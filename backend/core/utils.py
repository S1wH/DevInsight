def clean_json_response(content: str) -> str:
    content = content.strip()

    if content.startswith('```json'):
        content = content.replace('```json', '', 1)

    if content.endswith('```'):
        content = content[:-3]

    return content.strip()
