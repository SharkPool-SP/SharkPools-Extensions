// Name: Added Motion
// ID: SPaddedmotion
// Description: New Motion related Blocks!
// By: SharkPool
// License: MIT

//  Version 1.4.2

(function(Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) throw new Error("Added Motion must run unsandboxed");

  const Cast = Scratch.Cast;
  const vm = Scratch.vm;
  const runtime = vm.runtime;
  const CoordKey = Symbol("SPaddedmotion_rng_coordinates");

  const menuIconURI =
"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDQuMzU2IiBoZWlnaHQ9IjIwNC4zNTYiIHZpZXdCb3g9IjAgMCAyMDQuMzU2IDIwNC4zNTYiPjxnIHN0cm9rZS1taXRlcmxpbWl0PSIxMCI+PHBhdGggZD0iTTAgMTAyLjE3OEMwIDQ1Ljc0NyA0NS43NDcgMCAxMDIuMTc4IDBzMTAyLjE3OCA0NS43NDggMTAyLjE3OCAxMDIuMTc4LTQ1Ljc0OCAxMDIuMTc4LTEwMi4xNzggMTAyLjE3OFMwIDE1OC42MDggMCAxMDIuMTc4IiBmaWxsPSIjMzY2YWIzIi8+PHBhdGggZD0iTTkuMDgzIDEwMi4xNzhjMC01MS40MTUgNDEuNjgtOTMuMDk1IDkzLjA5NS05My4wOTVzOTMuMDk1IDQxLjY4IDkzLjA5NSA5My4wOTUtNDEuNjggOTMuMDk1LTkzLjA5NSA5My4wOTUtOTMuMDk1LTQxLjY4LTkzLjA5NS05My4wOTUiIGZpbGw9IiM0Yzk3ZmYiLz48cGF0aCBkPSJNMTAyLjE3OCAxNzguODY4Yy05LjY5IDAtMTcuNTQ2LTM0LjMzNS0xNy41NDYtNzYuNjlzNy44NTUtNzYuNjkgMTcuNTQ2LTc2LjY5IDE3LjU0NiAzNC4zMzUgMTcuNTQ2IDc2LjY5LTcuODU1IDc2LjY5LTE3LjU0NiA3Ni42OXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI1Ii8+PHBhdGggZD0iTTE4My4xNzggMTAyLjE3OGMwIDguNTQtMzYuMjY1IDE1LjQ2NC04MSAxNS40NjRzLTgxLTYuOTI0LTgxLTE1LjQ2NCAzNi4yNjUtMTUuNDY0IDgxLTE1LjQ2NCA4MSA2LjkyNCA4MSAxNS40NjR6IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNSIvPjxwYXRoIGQ9Ik0xNDIuNjAxIDE0NS44NGEzLjI0IDMuMjQgMCAwIDEtMi4yOS0uOTQ3TDU5LjQ2NSA2NC4wNDRhMy4yNCAzLjI0IDAgMCAxIDAtNC41OCAzLjI0IDMuMjQgMCAwIDEgNC41OCAwbDgwLjg0NiA4MC44NDZhMy4yNCAzLjI0IDAgMCAxLTIuMjkgNS41M3oiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxMCIvPjxwYXRoIGQ9Ik05My40NyA3NS42NTRjMCA5LjgzOS03Ljk3NiAxNy44MTUtMTcuODE1IDE3LjgxNVM1Ny44NCA4NS40OTMgNTcuODQgNzUuNjU0czcuOTc2LTE3LjgxNSAxNy44MTUtMTcuODE1UzkzLjQ3IDY1LjgxNSA5My40NyA3NS42NTR6IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMTAiLz48cGF0aCBkPSJNOTEgMTEyLjQzMmMtOS41NzUtMi4yNi0xNS41MDUtMTEuODU3LTEzLjI0NC0yMS40MzIgMi4yNjEtOS41NzYgMTEuODU3LTE1LjUwNSAyMS40MzItMTMuMjQ0IDkuNTc2IDIuMjYgMTUuNTA2IDExLjg1NiAxMy4yNDUgMjEuNDMyUzEwMC41NzYgMTE0LjY5MyA5MSAxMTIuNDMyeiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEwIi8+PHBhdGggZD0iTTEzMi4zNDIgMTE0LjUyNGMwIDkuODM5LTcuOTc4IDE3LjgxNy0xNy44MTcgMTcuODE3cy0xNy44MTUtNy45NzgtMTcuODE1LTE3LjgxNyA3Ljk3Ni0xNy44MTUgMTcuODE1LTE3LjgxNSAxNy44MTcgNy45NzkgMTcuODE3IDE3LjgxNXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxMCIvPjxwYXRoIGQ9Ik0xNDIuNjAxIDE0NS44NGEzLjI0IDMuMjQgMCAwIDEtMi4yOS0uOTQ3bC0xOS44NDItMTkuODQyYTMuMjM2IDMuMjM2IDAgMCAxIDAtNC41OCAzLjI0IDMuMjQgMCAwIDEgNC41OCAwbDE5Ljg0MiAxOS44NDFhMy4yNCAzLjI0IDAgMCAxIDAgNC41OCAzLjI1IDMuMjUgMCAwIDEtMi4yOS45NDh6IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMTAiLz48cGF0aCBkPSJNMTQyLjYwMSAxNDUuODRhMy4yNCAzLjI0IDAgMCAxLTIuMjktLjk0N0w1OS40NjUgNjQuMDQ0YTMuMjQgMy4yNCAwIDAgMSAwLTQuNTggMy4yNCAzLjI0IDAgMCAxIDQuNTggMGw4MC44NDYgODAuODQ2YTMuMjQgMy4yNCAwIDAgMS0yLjI5IDUuNTMiIGZpbGw9IiM0Yzk3ZmYiLz48cGF0aCBkPSJNOTMuNDcgNzUuNjU0YzAgOS44MzktNy45NzYgMTcuODE1LTE3LjgxNSAxNy44MTVTNTcuODQgODUuNDkzIDU3Ljg0IDc1LjY1NHM3Ljk3Ni0xNy44MTUgMTcuODE1LTE3LjgxNVM5My40NyA2NS44MTUgOTMuNDcgNzUuNjU0IiBmaWxsPSIjMzY2YWIzIi8+PHBhdGggZD0iTTkxIDExMi40MzJjLTkuNTc1LTIuMjYtMTUuNTA1LTExLjg1Ny0xMy4yNDQtMjEuNDMyIDIuMjYxLTkuNTc2IDExLjg1Ny0xNS41MDUgMjEuNDMyLTEzLjI0NCA5LjU3NiAyLjI2IDE1LjUwNiAxMS44NTYgMTMuMjQ1IDIxLjQzMlMxMDAuNTc2IDExNC42OTMgOTEgMTEyLjQzMiIgZmlsbD0iIzM2NmFiMyIvPjxwYXRoIGQ9Ik0xMzIuMzQyIDExNC41MjRjMCA5LjgzOS03Ljk3OCAxNy44MTctMTcuODE3IDE3LjgxN3MtMTcuODE1LTcuOTc4LTE3LjgxNS0xNy44MTcgNy45NzYtMTcuODE1IDE3LjgxNS0xNy44MTUgMTcuODE3IDcuOTc5IDE3LjgxNyAxNy44MTUiIGZpbGw9IiMzNjZhYjMiLz48cGF0aCBkPSJtMTQwLjMxMSAxNDQuODkzLTE5Ljg0Mi0xOS44NDJhMy4yMzYgMy4yMzYgMCAwIDEgMC00LjU4IDMuMjQgMy4yNCAwIDAgMSA0LjU4IDBsMTkuODQyIDE5Ljg0MWEzLjI0IDMuMjQgMCAwIDEgMCA0LjU4IDMuMjUgMy4yNSAwIDAgMS0yLjI5Ljk0OHMtMS42NTctLjMxNy0yLjI5LS45NDciIGZpbGw9IiMzNjZhYjMiLz48cGF0aCBkPSJNMTE1LjM0MyA2MS42NDFjMS44NSAxMS40NiAyLjkzOCAyNS40NDQgMi45MzggNDAuNTM3IDAgMTMuMDUyLS44MTMgMjUuMjc0LTIuMjMgMzUuNzUzIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNSIvPjxwYXRoIGQ9Ik0xNTUuMDAyIDExMy45MDFjLTE0LjE4MyAyLjMzMS0zMi42NDEgMy43NC01Mi44MjQgMy43NC0xNS44MDcgMC0zMC41NTctLjg2NC00My4wMjMtMi4zNTkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI1Ii8+PHBhdGggZD0iTTM3Ljc5NSAxMTIuNjg3YzAtNy4wMSA1LjY4Mi0xMi42OTMgMTIuNjkyLTEyLjY5M3MxMi42OTMgNS42ODMgMTIuNjkzIDEyLjY5My01LjY4MyAxMi42OTItMTIuNjkzIDEyLjY5Mi0xMi42OTItNS42ODMtMTIuNjkyLTEyLjY5MnptNjUuMjkxLTU4LjU3NmMwLTcuMDEgNS42ODItMTIuNjkyIDEyLjY5Mi0xMi42OTJzMTIuNjkzIDUuNjgyIDEyLjY5MyAxMi42OTItNS42ODMgMTIuNjkzLTEyLjY5MyAxMi42OTMtMTIuNjkyLTUuNjgzLTEyLjY5Mi0xMi42OTN6IiBmaWxsPSIjMzY2YWIzIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNSIvPjwvZz48L3N2Zz4=";

  class SPAddedMotion {
    getInfo() {
      return {
        id: "SPaddedmotion",
        name: "Added Motion",
        color1: "#4c97ff",
        menuIconURI,
        blocks: [
          {
            opcode: "moveinangledirection",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "move [NAME] [STEPS] steps towards direction [DIRECTION]",
            filter: [Scratch.TargetType.SPRITE],
            arguments: {
              STEPS: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 },
              DIRECTION: { type: Scratch.ArgumentType.ANGLE, defaultValue: 90 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS2" }
            }
          },
          {
            opcode: "rotateStyle",
            blockType: Scratch.BlockType.REPORTER,
            extensions: ["colours_motion"],
            text: "rotation style",
            filter: [Scratch.TargetType.SPRITE]
          },
          "---",
          {
            opcode: "randomcoordinate",
            blockType: Scratch.BlockType.REPORTER,
            extensions: ["colours_motion"],
            text: "random change in [COORDINATE] at [MAXCHANGE] steps in [STAGE] stage",
            arguments: {
              COORDINATE: { type: Scratch.ArgumentType.STRING, menu: "COORDINATE" },
              MAXCHANGE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 },
              STAGE: { type: Scratch.ArgumentType.STRING, menu: "STAGE" }
            }
          },
          "---",
          {
            opcode: "moveSprite",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "set [NAME] position to x [x] y [y]",
            arguments: {
              x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS" }
            }
          },
          {
            opcode: "moveSprite2",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "change [NAME] position by x [x] y [y]",
            arguments: {
              x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 },
              y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS" }
            }
          },
          "---",
          {
            opcode: "betterGlide",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "glide [NAME] [SECS] secs to x: [X] y: [Y]",
            filter: [Scratch.TargetType.SPRITE],
            arguments: {
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              SECS: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS2" }
            }
          },
          {
            opcode: "whileGlide",
            blockType: Scratch.BlockType.LOOP,
            extensions: ["colours_motion"],
            text: "while gliding [NAME] [SECS] secs to x: [X] y: [Y] run",
            filter: [Scratch.TargetType.SPRITE],
            arguments: {
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              SECS: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS2" }
            }
          },
          "---",
          {
            opcode: "directSprite",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "set [NAME] direction to [ANGLE]",
            arguments: {
              ANGLE: { type: Scratch.ArgumentType.ANGLE, defaultValue: 90 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS" }
            }
          },
          {
            opcode: "directSprite2",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "change [NAME] direction by [ANGLE] degrees",
            arguments: {
              ANGLE: { type: Scratch.ArgumentType.ANGLE, defaultValue: 15 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS" }
            }
          },
          "---",
          {
            opcode: "sizeSprite",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "set [NAME] size to [SIZE]",
            arguments: {
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS" }
            }
          },
          {
            opcode: "sizeSprite2",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_motion"],
            text: "change [NAME] size by [SIZE]",
            arguments: {
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 },
              NAME: { type: Scratch.ArgumentType.STRING, menu: "TARGETS" }
            }
          }
        ],
        menus: {
          COORDINATE: ["x", "y"],
          STAGE: ["boxed", "freeroam"],
          // Originally these menus were different, but theres no reason for that nowadays.
          // Can't remove them either since it would break compatibility.
          TARGETS: {
            acceptReporters: true,
            items: "_getTargets",
          },
          TARGETS2: {
            acceptReporters: true,
            items: "_getTargets",
          }
        }
      };
    }

    // Helper Funcs
    _getTargets() {
      const spriteNames = [{ text: "myself", value: "_myself_" }];

      const targets = runtime.targets;
      for (let i = 1; i < targets.length; i++) {
        const target = targets[i];
        if (target.isOriginal) {
          const targetName = target.getName();
          spriteNames.push({ text: targetName, value: targetName });
        }
      }

      return spriteNames.length > 0 ? spriteNames : [""];
    }

    _getTarget(name, util) {
      return name === "_myself_"
        ? util.target
        : runtime.getSpriteTargetByName(name) || runtime.getTargetById(name);
    }

    // Block Funcs
    moveSprite(args, util) {
      const target = this._getTarget(args.NAME, util);
      if (!target) return;
      target.setXY(Cast.toNumber(args.x), Cast.toNumber(args.y));
    }

    moveSprite2(args, util) {
      const target = this._getTarget(args.NAME, util);
      if (!target) return;
      target.setXY(target.x + Cast.toNumber(args.x), target.y + Cast.toNumber(args.y));
    }

    directSprite(args, util) {
      const target = this._getTarget(args.NAME, util);
      if (!target) return;
      target.setDirection(Cast.toNumber(args.ANGLE));
    }

    directSprite2(args, util) {
      const target = this._getTarget(args.NAME, util);
      if (!target) return;
      target.setDirection(target.direction + Cast.toNumber(args.ANGLE));
    }

    sizeSprite(args, util) {
      const target = this._getTarget(args.NAME, util);
      if (!target) return;
      target.setSize(Cast.toNumber(args.SIZE));
    }

    sizeSprite2(args, util) {
      const target = this._getTarget(args.NAME, util);
      if (!target) return;
      target.setSize(target.size + Cast.toNumber(args.SIZE));
    }

    moveinangledirection(args, util) {
      const target = this._getTarget(args.NAME, util);
      if (target) {
        const steps = -Cast.toNumber(args.STEPS);
        const direction = Cast.toNumber(args.DIRECTION);
        const radians = (Math.PI / 180) * ((direction + 90) * -1);
        const deltaX = steps * Math.cos(radians);
        const deltaY = steps * Math.sin(radians);

        target.setXY(target.x + deltaX, target.y + deltaY);
      }
    }

    randomcoordinate(args, util) {
      const coord = args.COORDINATE === "x" ? "x" : "y";
      const target = util.target;
      if (!target[CoordKey]) target[CoordKey] = { x: 0, y: 0 };

      const rngCoord = target[CoordKey];
      const rngChange = Math.floor(Math.random() * Cast.toNumber(args.MAXCHANGE));
      let sign = Math.random() < 0.5 ? -1 : 1;
      if (rngCoord[coord] != 0) {
        if (Math.random() > 0.75) {
          sign = -Math.sign(rngCoord[coord])
          rngCoord[coord] = sign;
        } else {
          sign = Math.sign(rngCoord[coord]);
        }
      }

      const value = rngChange * sign;
      rngCoord[coord] += value;
      if (args.STAGE === "freeroam") return value;
      else {
        const bound = (coord === "x" ? runtime.stageWidth : runtime.stageHeight) / 2;
        let delta = 0;
        if (Math.abs(rngCoord[coord]) > bound) {
          rngCoord[coord] = 0;
          delta = Math.abs(rngCoord[coord]) - bound;
        }

        return value - delta;
      }
    }

    rotateStyle(_, util) {
      return util.target.rotationStyle;
    }

    betterGlide(args, util, loop) {
      const target = this._getTarget(args.NAME, util);
      if (!target) return;

      if (!util.stackFrame.startTime) {
        util.stackFrame.startTime = new Date().getTime();
        util.stackFrame.duration = Cast.toNumber(args.SECS);
        util.stackFrame.startX = target.x;
        util.stackFrame.startY = target.y;
        util.stackFrame.endX = Cast.toNumber(args.X);
        util.stackFrame.endY = Cast.toNumber(args.Y);
        if (util.stackFrame.duration <= 0) {
          target.setXY(util.stackFrame.endX, util.stackFrame.endY);
          return;
        }

        if (loop === "on") util.startBranch(1, true);
        else util.yield();
      } else {
        const timeElapsed = new Date().getTime() - util.stackFrame.startTime;
        if (timeElapsed < util.stackFrame.duration * 1000) {
          const frac = timeElapsed / (util.stackFrame.duration * 1000);
          const dx = frac * (util.stackFrame.endX - util.stackFrame.startX);
          const dy = frac * (util.stackFrame.endY - util.stackFrame.startY);
          target.setXY(util.stackFrame.startX + dx, util.stackFrame.startY + dy);
          if (loop === "on") util.startBranch(1, true);
          else util.yield();
        } else {
          target.setXY(util.stackFrame.endX, util.stackFrame.endY);
        }
      }
    }

    whileGlide(args, util) {
      this.betterGlide(args, util, "on");
    }
  }

  Scratch.extensions.register(new SPAddedMotion());
})(Scratch);
