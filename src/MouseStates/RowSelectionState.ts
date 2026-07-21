import { HEADER_H, ROWHDR_W } from "../constants.js";
import type { Grid } from "../Grid.js";
import type { IMouseState } from "../Interfaces/IMouseState.js";
import type { MouseEventHandler } from "../MouseEventHandler.js";

export class RowSelectionState implements IMouseState {
  private active = false;

  constructor(private grid: Grid) {}

  mouseDown(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    const x = e.offsetX, y = e.offsetY;

    if (x < ROWHDR_W && y > HEADER_H) {
      mouseEventHandler.setIsDragging(true);
      const row = mouseEventHandler.getRowAtY(y);
      this.grid.getSelection().selectRow(row, this.grid.getColManager().getCount());
      this.grid.render();
      this.active = true;
      return true;
    }

    return false;
  }

  mouseMove(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    const y = e.offsetY;
    if (y > HEADER_H) {
      const row = mouseEventHandler.getRowAtY(y);
      this.grid.getSelection().extendTo(row, this.grid.getColManager().getCount() - 1);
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
