# {{APP_TITLE}}

{{APP_DESCRIPTION}}

## Usage

Add `{{APP_NAME}}` to the `dependencies` of your store theme `manifest.json`:

```json
"dependencies": {
  "{{VENDOR}}.{{APP_NAME}}": "0.x"
}
```

Then use the `{{APP_NAME}}` block in your store templates:

```json
{
  "{{APP_NAME}}": {
    "children": ["rich-text#example"]
  }
}
```

## Props

| Prop name  | Type     | Description           | Default value |
| ---------- | -------- | --------------------- | ------------- |
| `greeting` | `string` | Name shown in the UI. | `"World"`     |
