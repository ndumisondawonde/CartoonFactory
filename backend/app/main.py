import json
import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel


app = FastAPI(
    title="CartoonFactory API",
    version="0.4.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise RuntimeError("OPENAI_API_KEY is not configured.")

client = OpenAI(api_key=api_key)


class ScriptRequest(BaseModel):
    idea: str


@app.get("/")
async def root():
    return {
        "name": "CartoonFactory API",
        "status": "running",
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.post("/generate-script")
async def generate_script(request: ScriptRequest):
    idea = request.idea.strip()

    if not idea:
        raise HTTPException(
            status_code=400,
            detail="A video idea is required.",
        )

    try:
        response = client.responses.create(
            model="gpt-5.5",
            instructions=(
                "You are a professional writer and visual director for short "
                "animated cartoon videos. Return only valid JSON without Markdown "
                "code fences or additional commentary."
            ),
            input=f"""
Create a funny animated cartoon based on this idea:

{idea}

The cartoon should be approximately 60 to 90 seconds long.

Return exactly one valid JSON object using this structure:

{{
  "title": "Cartoon title",
  "characters": [
    {{
      "name": "Character name",
      "description": "Detailed visual and personality description"
    }}
  ],
  "setting": "Detailed description of the location and atmosphere",
  "intro": "Opening narration and action",
  "scenes": [
    {{
      "scene_number": 1,
      "title": "Scene title",
      "description": "Everything that happens during this scene",
      "image_prompt": "A detailed standalone prompt for generating one animated cartoon image representing this scene. Include the characters, their appearance, expressions, poses, environment, lighting, camera framing, and visual style.",
      "voiceover": "Narration that should be spoken during this scene",
      "dialogue": [
        {{
          "character": "Character name",
          "line": "Dialogue spoken by the character"
        }}
      ]
    }}
  ],
  "ending": "Funny, surprising, or memorable final moment"
}}

Requirements:

- Create between 3 and 5 scenes.
- Every scene must include an image_prompt.
- Every image_prompt must make sense without reading another scene.
- Character appearances must remain consistent across all image prompts.
- Every scene must include a voiceover string.
- Use an empty string when a scene does not need narration.
- Use an empty dialogue array when nobody speaks.
- Do not include copyrighted logos or written text inside image prompts.
""",
        )

        output_text = response.output_text.strip()

        if not output_text:
            raise ValueError("OpenAI returned an empty response.")

        script = json.loads(output_text)

        required_fields = {
            "title",
            "characters",
            "setting",
            "intro",
            "scenes",
            "ending",
        }

        missing_fields = required_fields.difference(script.keys())

        if missing_fields:
            raise ValueError(
                f"Generated script is missing fields: "
                f"{', '.join(sorted(missing_fields))}"
            )

        if not isinstance(script["scenes"], list) or not script["scenes"]:
            raise ValueError("Generated script does not contain any scenes.")

        for scene in script["scenes"]:
            if not scene.get("image_prompt"):
                raise ValueError(
                    "One or more generated scenes are missing an image prompt."
                )

            if "voiceover" not in scene:
                scene["voiceover"] = ""

            if "dialogue" not in scene:
                scene["dialogue"] = []

        return script

    except json.JSONDecodeError as error:
        print(f"Invalid JSON returned by OpenAI: {error}")

        raise HTTPException(
            status_code=500,
            detail="OpenAI returned an invalid script format.",
        ) from error

    except HTTPException:
        raise

    except Exception as error:
        print(f"Script generation error: {error}")

        raise HTTPException(
            status_code=500,
            detail="The structured script could not be generated.",
        ) from error