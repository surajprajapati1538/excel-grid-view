import { HEADER_H, ROWHDR_W } from "../constants.js";
import type { Grid } from "../Grid.js";
import type { IMouseState } from "../Interfaces/IMouseState.js";
import type { MouseEventHandler } from "../MouseEventHandler.js";

export class CellSelectionMouseState implements IMouseState {
  private active = false;

  constructor(private grid: Grid) {}

  mouseDown(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    const x = e.offsetX, y = e.offsetY;

    if (x > ROWHDR_W && y > HEADER_H) {
      const row = mouseEventHandler.getRowAtY(y);
      const col = mouseEventHandler.getColAtX(x);

      this.grid.getSelection().selectCell(row, col);
      mouseEventHandler.setIsDragging(true);
      this.grid.render();
      this.active = true;
      return true;
    }

    return false;
  }

  mouseMove(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    const x = e.offsetX, y = e.offsetY;

    if (!this.active && !mouseEventHandler.getIsDragging()) {
      if (this.grid.getResizeManager().getColumnBorderIndexAt(x, y) !== null) {
        this.grid.getCanvas().style.cursor = "col-resize";
      } else if (this.grid.getResizeManager().getRowBorderIndexAt(x, y) !== null) {
        this.grid.getCanvas().style.cursor = "row-resize";
      } else {
        this.grid.getCanvas().style.cursor = "default";
      }
      return false;
    }

    if (!this.active) return false;

    if (x < ROWHDR_W || y < HEADER_H) return true;

    const row = mouseEventHandler.getRowAtY(y);
    const col = mouseEventHandler.getColAtX(x);
    this.grid.getSelection().extendTo(row, col);
    this.grid.render();
    return true;
  }

  mouseUp(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    if (!this.active) return false;

    mouseEventHandler.setIsDragging(false);
    this.active = false;
    return true;
  }

  DbClick(e: MouseEvent, mouseEventHandler: MouseEventHandler): boolean {
    const x = e.offsetX, y = e.offsetY;
    if (x < ROWHDR_W || y < HEADER_H) return false;

    const row = mouseEventHandler.getRowAtY(y);
    const col = mouseEventHandler.getColAtX(x);

    this.grid.getCellEditor().startEditing(row, col);
    this.grid.render();
    return true;
  }
}
