// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { veto } from "../../src/model/model";
import { cellPoint as at, nativeDrag, pointer, setup } from "./harness";

// What a gesture's end tells: whether the model refused the landing it showed, and nothing more
// once a listener of its last frame ended it.

const apart = () => ({
    layout: [
        { id: "a", x: 0, y: 0, w: 2, h: 1 },
        { id: "b", x: 4, y: 0, w: 2, h: 1 },
    ],
});

describe("a gesture's end", () => {
    it("tells `refused` when a middleware refused the landing, and runs no command", () => {
        const grid = setup({
            layout: [
                { id: "a", x: 0, y: 0, w: 1, h: 1 },
                { id: "b", x: 4, y: 0, w: 1, h: 1 },
            ],
        });
        grid.model.use((ctx, next) =>
            ctx.command === "item.move" && ctx.payload.x > 2
                ? veto("not past column 2")
                : next(),
        );
        const commands: string[] = [];
        grid.model.subscribe((event) => commands.push(event.command));
        let press = pointer(grid.item("a"), ...at(0, 0));
        press.move(...at(6, 0));
        press.release(...at(6, 0));
        expect(grid.events.at(-1)).toMatchObject({
            type: "drag-stop",
            refused: true,
        });
        expect(commands).toEqual([]);
        press = pointer(grid.item("a"), ...at(0, 0));
        press.move(...at(2, 0));
        press.release(...at(2, 0));
        expect(grid.events.at(-1)).toMatchObject({
            type: "drag-stop",
            refused: false,
        });
        expect(commands).toEqual(["item.move"]);
    });

    it("commits nothing when a listener cancels it on the release's frame, and still swallows the click", () => {
        const grid = setup(apart());
        const commands: string[] = [];
        grid.model.subscribe((event) => commands.push(event.command));
        let armed = false;
        grid.engine.subscribe((event) => {
            if (armed && event.type === "drag")
                grid.engine.run("cancel-gesture");
        });
        let clicks = 0;
        grid.item("a").addEventListener("click", () => clicks++);
        const before = grid.model.get("layout");
        const press = pointer(grid.item("a"), ...at(0, 0));
        press.move(...at(1, 0));
        armed = true;
        // the release is somewhere the last frame had not drawn: its own frame tells `drag`
        press.release(...at(8, 0));
        expect(grid.events.map((event) => event.type)).toEqual([
            "drag-start",
            "drag",
            "drag",
            "cancel",
        ]);
        expect(commands).toEqual([]);
        expect(grid.model.get("layout")).toBe(before);
        expect(grid.view().gesture).toBeUndefined();
        grid.item("a").dispatchEvent(
            new MouseEvent("click", { bubbles: true }),
        );
        expect(clicks).toBe(0);
    });

    it("runs only the app's command when a listener runs one on the release's frame", () => {
        const grid = setup(apart());
        const commands: string[] = [];
        grid.model.subscribe((event) => commands.push(event.command));
        let armed = false;
        grid.engine.subscribe((event) => {
            if (!armed || event.type !== "drag") return;
            armed = false;
            grid.model.run("item.remove", { itemId: "b" });
        });
        const press = pointer(grid.item("a"), ...at(0, 0));
        press.move(...at(1, 0));
        armed = true;
        press.release(...at(8, 0));
        expect(commands).toEqual(["item.remove"]);
        expect(grid.events.at(-1)?.type).toBe("cancel");
        expect(grid.model.get("item-by", { itemId: "a" })?.x).toBe(0);
    });

    it("adds nothing when a listener cancels a native drop on the drop's frame", () => {
        const grid = setup({
            ...apart(),
            engine: { onExternalDrag: () => ({ w: 1, h: 1 }) },
        });
        const commands: string[] = [];
        grid.model.subscribe((event) => commands.push(event.command));
        let armed = false;
        grid.engine.subscribe((event) => {
            if (armed && event.type === "drop-over")
                grid.engine.run("cancel-gesture");
        });
        const before = grid.model.get("layout");
        nativeDrag(grid.root, "dragenter", ...at(8, 0));
        armed = true;
        nativeDrag(grid.root, "drop", ...at(10, 0));
        expect(grid.events.map((event) => event.type)).toEqual([
            "drop-start",
            "drop-over",
            "drop-over",
            "drop-cancel",
        ]);
        expect(commands).toEqual([]);
        expect(grid.model.get("layout")).toBe(before);
        expect(grid.view().gesture).toBeUndefined();
    });
});
