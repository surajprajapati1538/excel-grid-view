import type { Grid } from "../Grid.js";
import type { IMouseState } from "../Interfaces/IMouseState.js";
import type { MouseEventHandler } from "../MouseEventHandler.js";

export class ColResizeState implements IMouseState {
  private active = false;

  constructor(private grid: Grid) {}

  mouseDown(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    const x = e.offsetX, y = e.offsetY;

    if (this.grid.getResizeManager().getColumnBorderIndexAt(x, y) == null) {
      return false;
    }

    mouseEventHandler.setIsDragging(true);
    this.grid.getResizeManager().resizeColDown(x, y);
    this.active = true;
    return true;
  }

  mouseMove(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    const x = e.offsetX, y = e.offsetY;
    this.grid.getResizeManager().resizeColMove(x, y);
    return true;
  }

  mouseUp(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    mouseEventHandler.setIsDragging(false);
    this.grid.getResizeManager().resizeColUp();
    this.active = false;
    return true;
  }

  DbClick(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    return false;
  }
}
