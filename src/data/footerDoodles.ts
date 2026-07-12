export type FooterDoodleKind = "shape" | "letter" | "number" | "pet";

export type FooterDoodle = {
  id: string;
  kind: FooterDoodleKind;
  path: string;
};

/** Hand-sketched SVG paths — wobbly lines, draw → erase cycle. */
export const footerDoodles: FooterDoodle[] = [
  // shapes
  {
    id: "star",
    kind: "shape",
    path: "M362 112 L396 232 L518 238 L420 304 L450 422 L362 346 L274 422 L304 304 L206 238 L328 232 Z",
  },
  {
    id: "peak",
    kind: "shape",
    path: "M248 382 L362 148 L476 384 M286 382 L438 378",
  },
  {
    id: "heart",
    kind: "shape",
    path: "M362 408 C278 328 218 286 248 224 C278 162 362 182 362 228 C362 182 446 162 476 224 C506 286 446 328 362 408",
  },
  {
    id: "loop",
    kind: "shape",
    path: "M362 132 C268 132 218 208 218 286 C218 364 278 412 362 412 C446 412 506 364 506 286 C506 208 456 132 362 132",
  },
  // pets
  {
    id: "cat",
    kind: "pet",
    path: "M362 178 C298 172 252 232 258 296 C264 358 312 392 362 394 C412 392 460 358 466 296 C472 234 426 174 362 178 M304 192 L278 122 M420 192 L446 124 M324 268 L282 254 M398 268 L440 254",
  },
  {
    id: "paw",
    kind: "pet",
    path: "M362 336 C336 298 378 272 412 290 C432 306 428 344 392 356 C366 364 348 352 362 336 M302 258 C292 232 314 214 334 224 M422 258 C432 232 410 214 390 224 M278 318 C268 294 286 278 306 284 M446 318 C456 294 438 278 418 284",
  },
  {
    id: "curl",
    kind: "pet",
    path: "M268 302 C318 198 402 188 452 258 C478 298 462 352 412 378 C352 410 282 382 258 332 C242 298 248 262 268 302",
  },
  {
    id: "bone",
    kind: "pet",
    path: "M272 262 C272 232 296 214 322 224 C348 234 362 258 362 262 C362 258 376 234 402 224 C428 214 452 232 452 262 C452 292 428 310 402 300 C376 290 362 266 362 262 C362 266 348 290 322 300 C296 310 272 292 272 262",
  },
  {
    id: "fish",
    kind: "pet",
    path: "M218 262 C318 178 442 178 542 262 C442 346 318 346 218 262 M542 262 L582 238 M542 262 L582 286",
  },
  // letters
  {
    id: "letter-p",
    kind: "letter",
    path: "M258 382 L258 138 L382 138 Q468 138 468 222 Q468 306 382 306 L258 306",
  },
  {
    id: "letter-a",
    kind: "letter",
    path: "M262 382 L362 128 L462 382 M296 292 L428 292",
  },
  {
    id: "letter-w",
    kind: "letter",
    path: "M238 138 L292 382 L362 218 L432 382 L486 138",
  },
  {
    id: "letter-m",
    kind: "letter",
    path: "M238 382 L238 138 L362 286 L486 138 L486 382",
  },
  // numbers
  {
    id: "number-1",
    kind: "number",
    path: "M362 382 L362 138 M328 172 L362 138 L396 172",
  },
  {
    id: "number-8",
    kind: "number",
    path: "M362 138 C292 138 242 188 242 248 C242 308 292 338 362 338 C432 338 482 308 482 248 C482 188 432 138 362 138 M362 338 C292 338 242 368 242 428 C242 488 292 518 362 518 C432 518 482 488 482 428 C482 368 432 338 362 338",
  },
  {
    id: "number-0",
    kind: "number",
    path: "M362 128 C262 128 198 208 198 308 C198 408 262 488 362 488 C462 488 526 408 526 308 C526 208 462 128 362 128",
  },
  {
    id: "number-18",
    kind: "number",
    path: "M228 382 L228 138 L328 138 Q388 138 388 198 Q388 258 228 258 L228 382 M428 138 L528 138 L428 382 L528 382",
  },
  {
    id: "number-26",
    kind: "number",
    path: "M228 382 C228 268 278 198 348 198 C418 198 468 268 468 338 L228 382 M488 138 C548 138 588 178 588 238 C588 298 548 338 488 338 C428 338 388 298 388 238 C388 178 428 138 488 138",
  },
];

export const SKETCH_CYCLE_MS = 5500;

export const doodleLibraryStats = {
  total: footerDoodles.length,
  shapes: footerDoodles.filter((item) => item.kind === "shape").length,
  pets: footerDoodles.filter((item) => item.kind === "pet").length,
  letters: footerDoodles.filter((item) => item.kind === "letter").length,
  numbers: footerDoodles.filter((item) => item.kind === "number").length,
};
