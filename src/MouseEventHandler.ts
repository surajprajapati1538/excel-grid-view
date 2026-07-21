import { HEADER_H, ROWHDR_W } from "./constants.js";
import type { Grid } from "./Grid.js";
import type { IMouseState } from "./Interfaces/IMouseState.js";
import { CellSelectionMouseState } from "./MouseStates/CellSelectionMouseState.js";
import { ColResizeState } from "./MouseStates/ColResizeState.js";
import { RowResizeState } from "./MouseStates/RowResizeState.js";
import { ColSelectionState } from "./MouseStates/ColSelectionState.js";
import { RowSelectionState } from "./MouseStates/RowSelectionState.js";

export class MouseEventHandler {
  // is mouse being dragged after selecting a cell (header or body cell)
  private isDragging: boolean;
  private states: IMouseState[];
  private currentMouseState: IMouseState;

  constructor(public grid: Grid) {
    this.isDragging = false;
    this.currentMouseState = new CellSelectionMouseState(this.grid);
    this.states = [
      new ColResizeState(this.grid),
      new RowResizeState(this.grid),
      new ColSelectionState(this.grid),
      new RowSelectionState(this.grid),
      this.currentMouseState
    ];
  }

  public changeState(newState: IMouseState) {
    this.currentMouseState = newState;
  }

  public setIsDragging(isDragging: boolean) {
    this.isDragging = isDragging;
  }

  public getIsDragging(): boolean {
    return this.isDragging;
  }

  // get row number at y
  public getRowAtY(y: number): number {
    return this.grid
      .getRowManager()
      .getIndexAtOffset(Math.max(0, y - HEADER_H + this.grid.getScrollY()));
  }

  // get column number at x
  public getColAtX(x: number) {
    return this.grid
      .getColManager()
      .getIndexAtOffset(Math.max(0, x - ROWHDR_W + this.grid.getScrollX()));
  }

  public bindEvents(): void {
    // mouse down -> start selection (cell, row, column, or range)
    this.grid
      .getCanvas()
      .addEventListener("pointerdown", (e) => this.onMouseDown(e as MouseEvent));

    // mouse move -> extend range selection while dragging
    this.grid
      .getCanvas()
      .addEventListener("pointermove", (e) => this.onMouseMove(e as MouseEvent));

    // mouse up -> stop dragging
    window.addEventListener("pointerup", (e) => this.onMouseUp(e as MouseEvent));

    // double click -> start editing the cell
    this.grid
      .getCanvas()
      .addEventListener("dblclick", (e) => this.onDblClick(e as MouseEvent));

    // undo/ redo handlers
    this.grid.getUndoButton().addEventListener("click", () => {
      this.grid.getUndoRedoManager().undo();
    });

    this.grid.getRedoButton().addEventListener("click", () => {
      this.grid.getUndoRedoManager().redo();
    });
  }

  private onMouseDown(e: MouseEvent): void {
      for (const state of this.states) {
          if (state.mouseDown && state.mouseDown(e, this)) {
              this.changeState(state);
              return;
          }
      }
  }

  private onMouseMove(e: MouseEvent): void {
      for (const state of this.states) {
          if (state.mouseMove && state.mouseMove(e, this)) {
              this.changeState(state);
              return;
          }
      }
  }

  private onMouseUp(e: MouseEvent): void {
      for (const state of this.states) {
          if (state.mouseUp && state.mouseUp(e, this)) {
              this.changeState(state);
              return;
          }
      }
  }

  private onDblClick(e: MouseEvent): void {
      for (const state of this.states) {
          if (state.DbClick && state.DbClick(e, this)) {
              this.changeState(state);
              return;
          }
      }
  }
}
