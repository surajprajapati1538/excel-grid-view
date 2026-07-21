import { HEADER_H, ROWHDR_W } from "../constants.js";
import type { Grid } from "../Grid.js";
import type { IMouseState } from "../Interfaces/IMouseState.js";
import type { MouseEventHandler } from "../MouseEventHandler.js";

export class ColSelectionState implements IMouseState {
  private active = false;

  constructor(private grid: Grid) {}

  mouseDown(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    const x = e.offsetX, y = e.offsetY;

    if (y < HEADER_H && x > ROWHDR_W) {
      mouseEventHandler.setIsDragging(true);
      const col = mouseEventHandler.getColAtX(x);
      this.grid.getSelection().selectColumn(col, this.grid.getRowManager().getCount());
      this.grid.render();
      this.active = true;
      return true;
    }

    return false;
  }

  mouseMove(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    const x = e.offsetX;
    if (x > ROWHDR_W) {
      const col = mouseEventHandler.getColAtX(x);
      this.grid.getSelection().extendTo(this.grid.getRowManager().getCount() - 1, col);
      this.grid.render();
    }
    return true;
  }

  mouseUp(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    mouseEventHandler.setIsDragging(false);
    this.active = false;
    return true;
  }

  DbClick(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    return false;
  }
}
