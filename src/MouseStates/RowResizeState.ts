import type { Grid } from "../Grid.js";
import type { IMouseState } from "../Interfaces/IMouseState.js";
import type { MouseEventHandler } from "../MouseEventHandler.js";

export class RowResizeState implements IMouseState {
  private active = false;

  constructor(private grid: Grid) {}

  mouseDown(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    const x = e.offsetX, y = e.offsetY;

    if (this.grid.getResizeManager().getRowBorderIndexAt(x, y) == null) {
      return false;
    }

    mouseEventHandler.setIsDragging(true);
    this.grid.getResizeManager().resizeRowDown(x, y);
    this.active = true;
    return true;
  }

  mouseMove(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    const x = e.offsetX, y = e.offsetY;
    this.grid.getResizeManager().resizeRowMove(x, y);
    return true;
  }

  mouseUp(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    mouseEventHandler.setIsDragging(false);
    this.grid.getResizeManager().resizeRowUp();
    this.active = false;
    return true;
  }

  DbClick(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    return false;
  }
}
