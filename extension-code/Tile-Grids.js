// Name: Tile Grids
// ID: SPgrids
// Description: Place Sprites on Grids.
// By: SharkPool
// License: MIT

// Version V.1.0.11

(function (Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) throw new Error("Tile Grids must run unsandboxed");

  const vm = Scratch.vm;
  const runtime = vm.runtime;

  const grids = new Map();

  const menuIconURI =
"data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyODUiIGhlaWdodD0iMjg1IiB2aWV3Qm94PSIwLDAsMjg1LDI4NSI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTk3LjUsLTM3LjUpIj48ZyBkYXRhLXBhcGVyLWRhdGE9InsmcXVvdDtpc1BhaW50aW5nTGF5ZXImcXVvdDs6dHJ1ZX0iIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCI+PHBhdGggZD0iTTk3LjUsMTgwYzAsLTc4LjcwMDU4IDYzLjc5OTQyLC0xNDIuNSAxNDIuNSwtMTQyLjVjNzguNzAwNTgsMCAxNDIuNSw2My43OTk0MiAxNDIuNSwxNDIuNWMwLDc4LjcwMDU4IC02My43OTk0MiwxNDIuNSAtMTQyLjUsMTQyLjVjLTc4LjcwMDU4LDAgLTE0Mi41LC02My43OTk0MiAtMTQyLjUsLTE0Mi41eiIgZmlsbD0iIzgxMDgwMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTExMS41LDE4MGMwLC03MC45Njg1OSA1Ny41MzE0MSwtMTI4LjUgMTI4LjUsLTEyOC41YzcwLjk2ODU5LDAgMTI4LjUsNTcuNTMxNDEgMTI4LjUsMTI4LjVjMCw3MC45Njg1OSAtNTcuNTMxNDEsMTI4LjUgLTEyOC41LDEyOC41Yy03MC45Njg1OSwwIC0xMjguNSwtNTcuNTMxNDEgLTEyOC41LC0xMjguNXoiIGZpbGw9IiNjNjBiMDAiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIwIiBzdHJva2UtbGluZWNhcD0iYnV0dCIvPjxwYXRoIGQ9Ik0xNjcuNjI1LDI1Mi4zNzV2LTE0NC43NWgxNDQuNzV2MTQ0Ljc1eiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTMxMS4xMjUsMjA0LjEyNWgtMTQxIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTI2NC4xMjUsMTA5djE0MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0yMTUuODc1LDEwOXYxNDIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTY5LDE1NS44NzVoMTQyIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIyMy43NSwxOTYuMjV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTIyMy43NSwyNDQuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTIyMy43NSwxNDcuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTE3NS4yNSwxNDcuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTI3MS43NSwxNDcuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PC9nPjwvZz48L3N2Zz4=";

  const blockIconURI =
"data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIxOTIuMTkyMTkiIGhlaWdodD0iMTkyLjE5MjE5IiB2aWV3Qm94PSIwLDAsMTkyLjE5MjE5LDE5Mi4xOTIxOSI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE0My45MDM5LC04My45MDM4OSkiPjxnIGRhdGEtcGFwZXItZGF0YT0ieyZxdW90O2lzUGFpbnRpbmdMYXllciZxdW90Ozp0cnVlfSIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIj48cGF0aCBkPSJNMTQzLjkwMzksMjc2LjA5NjA5di0xOTIuMTkyMTloMTkyLjE5MjE5djE5Mi4xOTIxOXoiIGZpbGw9IiNjNjBiMDAiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIwIiBzdHJva2UtbGluZWNhcD0iYnV0dCIvPjxwYXRoIGQ9Ik0xNjcuNjI1LDI1Mi4zNzV2LTE0NC43NWgxNDQuNzV2MTQ0Ljc1eiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTMxMS4xMjUsMjA0LjEyNWgtMTQxIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTI2NC4xMjUsMjUxdi0xNDIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjE1Ljg3NSwyNTF2LTE0MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xNjksMjA0LjEyNWgxNDIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTY5LDE1NS44NzVoMTQyIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIyMy43NSwxOTYuMjV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTIyMy43NSwyNDQuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTIyMy43NSwxNDcuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTE3NS4yNSwxNDcuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTI3MS43NSwxNDcuNzV2LTMyLjVoMzIuNXYzMi41eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PC9nPjwvZz48L3N2Zz4=";

  class SPgrids {
    getInfo() {
      return {
        id: "SPgrids",
        name: "Tile Grids",
        menuIconURI,
        blockIconURI,
        color1: "#c60b00",
        color2: "#b30a02",
        color3: "#810801",
        blocks: [
          {
            opcode: "createGrid",
            blockType: Scratch.BlockType.COMMAND,
            text: "create new grid named [NAME]",
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
            },
          },
          {
            opcode: "deleteGrid",
            blockType: Scratch.BlockType.COMMAND,
            text: "delete grid named [NAME]",
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
            },
          },
          {
            opcode: "deleteGrids",
            blockType: Scratch.BlockType.COMMAND,
            text: "delete all grids",
          },
          {
            opcode: "gridExists",
            blockType: Scratch.BlockType.BOOLEAN,
            text: "grid named [NAME] exists?",
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
            },
          },
          "---",
          {
            opcode: "setGrid",
            blockType: Scratch.BlockType.COMMAND,
            text: "set grid [NAME] tile size [WIDTH] by [HEIGHT]",
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
              WIDTH: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 30,
              },
              HEIGHT: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 30,
              },
            },
          },
          {
            opcode: "gridData",
            blockType: Scratch.BlockType.REPORTER,
            text: "tile [NAME] [ATTRIBUTE]",
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
              ATTRIBUTE: {
                type: Scratch.ArgumentType.STRING,
                menu: "attributes"
              },
            },
          },
          "---",
          {
            opcode: "placeOnGrid",
            blockType: Scratch.BlockType.COMMAND,
            text: "[FIT] [SPRITE] on grid [NAME] at x [X] y [Y]",
            arguments: {
              FIT: {
                type: Scratch.ArgumentType.STRING,
                menu: "FitType",
                defaultValue: "place",
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
              SPRITE: {
                type: Scratch.ArgumentType.STRING,
                menu: "TARGETS",
              },
              X: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              Y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "placeOnAxisGrid",
            blockType: Scratch.BlockType.COMMAND,
            text: "[FIT] [SPRITE] on grid [NAME] at [AXIS] [POS]",
            arguments: {
              FIT: {
                type: Scratch.ArgumentType.STRING,
                menu: "FitType"
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
              SPRITE: {
                type: Scratch.ArgumentType.STRING,
                menu: "TARGETS",
              },
              AXIS: {
                type: Scratch.ArgumentType.STRING,
                menu: "axis"
              },
              POS: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "offsetCenter",
            blockType: Scratch.BlockType.REPORTER,
            text: "center offset of grid [NAME] [ATTRIBUTE]",
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "grid1",
              },
              ATTRIBUTE: {
                type: Scratch.ArgumentType.STRING,
                menu: "attributes"
              },
            },
          },
        ],
        menus: {
          TARGETS: {
            acceptReporters: true,
            items: "_getTargets",
          },
          attributes: ["width", "height"],
          FitType: ["place", "fit", "fit and center"],
          axis: ["x", "y"]
        },
      };
    }

    createGrid(args) {
      grids.set(args.NAME, {
        width: 30,
        height: 30
      });
    }

    deleteGrid(args) {
      grids.delete(args.NAME);
    }

    deleteGrids() {
      grids.clear();
    }

    setGrid(args) {
      const width = Scratch.Cast.toNumber(args.WIDTH);
      const height = Scratch.Cast.toNumber(args.HEIGHT);

      if (!grids.has(args.NAME)) this.createGrid(args);
      const grid = grids.get(args.NAME);

      grid.width = Math.max(1, width);
      grid.height = Math.max(1, height);
    }

    gridExists(args) {
      return grids.has(args.NAME);
    }

    gridData(args) {
      const grid = grids.get(args.NAME);
      if (!grid) return "Grid Doesnt Exist!";

      switch (Scratch.Cast.toString(args.ATTRIBUTE)) {
        case "width": return grid.width;
        case "height": return grid.height;
        default: return "";
      }
    }

    offsetCenter(args) {
      const grid = grids.get(args.NAME);
      if (!grid) return "Grid Doesnt Exist!";

      switch (Scratch.Cast.toString(args.ATTRIBUTE)) {
        case "width": return grid.width / 2;
        case "height": return grid.height / 2;
        default: return "";
      }
    }

    placeOnGrid(args, util) {
      this._placeGrid(args, util, false);
    }

    placeOnAxisGrid(args, util) {
      this._placeGrid(args, util, true);
    }

    _placeGrid(args, util, useAxis) {
      if (!grids.has(args.NAME)) this.createGrid(args);
      const grid = grids.get(args.NAME);

      let target;
      if (args.SPRITE === "this sprite") target = util.target;
      else {
        target = runtime.getSpriteTargetByName(args.SPRITE);
        if (!target) return;
      }

      const tilePos = Scratch.Cast.toNumber(args.POS);
      const x = Scratch.Cast.toNumber(args.X);
      const y = Scratch.Cast.toNumber(args.Y);

      let translateX = grid.width;
      let translateY = grid.height;
      if (useAxis) {
        translateX = Math.round(tilePos / translateX) * translateX;
        translateY = Math.round(tilePos / translateY) * translateY;
        if (args.AXIS === "x") target.setXY(translateX, target.y);
        else target.setXY(target.x, translateY);
      } else {
        translateX = Math.round(x / translateX) * translateX;
        translateY = Math.round(y / translateY) * translateY;
        target.setXY(translateX, translateY);
      }

      if (Scratch.Cast.toString(args.FIT).includes("fit")) {
        const CCostume = target.sprite.costumes_[target.currentCostume];
        const spriteWidth = CCostume.size[0];
        const spriteHeight = CCostume.size[1];
        const tileSize = Math.min(grid.width, grid.height);

        let newSize;
        if (spriteWidth >= spriteHeight) {
          newSize = Math.min(tileSize, (tileSize * spriteHeight) / spriteWidth);
        } else {
          newSize = Math.min((tileSize * spriteWidth) / spriteHeight, tileSize);
        }

        if (100 > (spriteWidth + spriteHeight) / 2) {
          newSize = newSize * (100 / ((spriteWidth + spriteHeight) / 2));
        }

        target.setSize(newSize);
        if (args.FIT === "fit and center") {
          if (useAxis) {
            if (args.AXIS === "x") target.setXY(target.x + (grid.width / 2), target.y);
            else target.setXY(target.x, target.y + (grid.height / 2));
          } else {
            target.setXY(target.x + (grid.width / 2), target.y + (grid.height / 2));
          }
        }
      }
    }

    _getTargets() {
      const spriteNames = ["this sprite"];
      const targets = runtime.targets;
      for (let i = 1; i < targets.length; i++) {
        const target = targets[i];
        if (target.isOriginal) {
          spriteNames.push(target.getName());
        }
      }

      return spriteNames.length > 0 ? spriteNames : [""];
    }
  }

  Scratch.extensions.register(new SPgrids());
})(Scratch);
