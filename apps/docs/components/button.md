# Button

`@kedi/ui-react` exports a `Button` component.

## Example (code)

```tsx
import { Button } from "@kedi/ui-react";

export function Demo() {
  return (
    <>
      <Button onClick={() => alert("hello")}>Primary</Button>
      <Button variant="secondary">Secondary</Button>
    </>
  );
}
```

## Props

- `variant`: `"primary" | "secondary"`
- also supports native `button` props