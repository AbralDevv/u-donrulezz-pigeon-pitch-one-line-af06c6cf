import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "My flock runs a rooftop crumb startup with 310 cooing scouts owning 14 statues; we're raising a $2M seed round because our sole angel investor, Gladys on Bench 4, just went gluten-free.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
