// Name: Camera Sensing+
// ID: CameraSensingPlusSP
// Description: Expansion of the Video Sensing Blocks.
// By: SharkPool
// License: MIT

// Version V.2.0.02

(function(Scratch) {
  "use strict";
  if (!Scratch.extensions.unsandboxed) throw new Error("Camera Sensing+ must run unsandboxed");

  const menuIconURI =
"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDYuNTQ1IiBoZWlnaHQ9IjEwNi41NDUiIHZpZXdCb3g9IjAgMCAxMDYuNTQ1IDEwNi41NDUiPjxwYXRoIGQ9Ik0wIDUzLjI3MkMwIDIzLjg1MSAyMy44NSAwIDUzLjI3MiAwczUzLjI3MiAyMy44NSA1My4yNzIgNTMuMjcyLTIzLjg1IDUzLjI3Mi01My4yNzIgNTMuMjcyUzAgODIuNjk0IDAgNTMuMjcyIiBmaWxsPSIjMDBiMmE0Ii8+PHBhdGggZD0iTTY1LjE0NCA0MC4wMzRjLjE3NS4zNTguMzEuNjc0LjMxLjU4NXYyNC44MjRhMS4yMSAxLjIxIDAgMCAxLTEuMjA1IDEuMjA1LjcuNyAwIDAgMS0uMzUzLS4xM2wtLjIzMi0uMTgtMTUuMDgtOS4wNDl2NS41MDNjMCA0LjY5MS0zLjg1MyA4LjY3Ni04LjQzNiA4LjY3NmgtMjEuNDVjLTQuODU3LS4yMTItOC42NzYtNC4wMzEtOC42NzYtOC42NzZ2LTE5LjA0YzAtNC44NzcgMy43OTktOC42NzYgOC42NzctOC42NzZoMjEuNDVjNC42NjggMCA4LjQzNSAzLjgzMSA4LjQzNSA4LjY3NnY1LjU5MWwxNC44NzQtOS42NGMuNjUtLjM5IDEuMzM2LS4yNTMgMS42ODYuMzMxIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTg0LjAxIDQ0LjA5MXYxOC4zNjJtOS4xODEtOS4xODFINzQuODI4IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iOC41IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=";
  const blockIconURI =
"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2Ni42OTIiIGhlaWdodD0iNjYuNjkyIiB2aWV3Qm94PSIwIDAgNjYuNjkyIDY2LjY5MiI+PHBhdGggZD0iTTAgNjYuNjkyVjBoNjYuNjkydjY2LjY5MnoiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNNTcuNjE2IDIxLjYyM2MuMTU0LjMxNy4yNzQuNTk3LjI3NC41MTh2MjEuOTgzYTEuMDcgMS4wNyAwIDAgMS0xLjA2NyAxLjA2Ny42LjYgMCAwIDEtLjMxMy0uMTE0bC0uMjA1LS4xNi0xMy4zNTUtOC4wMTN2NC44NzJjMCA0LjE1NS0zLjQxMSA3LjY4NC03LjQ3IDcuNjg0SDE2LjQ4NmMtNC4zMDEtLjE4OC03LjY4My0zLjU3LTcuNjgzLTcuNjg0di0xNi44NmMwLTQuMzIgMy4zNjQtNy42ODQgNy42ODMtNy42ODRoMTguOTk1YzQuMTM1IDAgNy40NyAzLjM5MyA3LjQ3IDcuNjg0djQuOTUxbDEzLjE3My04LjUzOGMuNTc1LS4zNDQgMS4xODItLjIyMyAxLjQ5Mi4yOTQiIGZpbGw9IiNmZmYiLz48L3N2Zz4=";
  const videoSensingURI =
"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAxMCkiIHN0cm9rZT0iIzAwMCIgZmlsbD0ibm9uZSIgc3Ryb2tlLW9wYWNpdHk9Ii4xNSI+PGNpcmNsZSBmaWxsPSIjRkZGIiBvcGFjaXR5PSIuMjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgY3g9IjMyIiBjeT0iMTYiIHI9IjQuNSIvPjxjaXJjbGUgZmlsbD0iI0ZGRiIgb3BhY2l0eT0iLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgY3g9IjMyIiBjeT0iMTIiIHI9IjQuNSIvPjxjaXJjbGUgZmlsbD0iI0ZGRiIgb3BhY2l0eT0iLjc1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGN4PSIzMiIgY3k9IjgiIHI9IjQuNSIvPjxjaXJjbGUgZmlsbD0iI0ZGRiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjeD0iMzIiIGN5PSI0IiByPSI0LjUiLz48cGF0aCBkPSJtMjIuNjcyIDQuNDItNi4xNzIgNFY2LjFjMC0yLjAxLTEuNTYzLTMuNi0zLjUtMy42SDQuMUMyLjA3NiAyLjUuNSA0LjA3Ni41IDYuMVYxNGMwIDEuOTI3IDEuNTg0IDMuNTEyIDMuNiAzLjZIMTNjMS45MDIgMCAzLjUtMS42NTMgMy41LTMuNnYtMi4yODNsNi4yNTcgMy43NTQuMDk3LjA3NWMuMDIuMDIuMDk4LjA1NC4xNDYuMDU0LjI2NyAwIC41LS4yMTcuNS0uNVY0LjhjMCAuMDM3LS4wNTYtLjA5NC0uMTI5LS4yNDMtLjE0NS0uMjQyLS40My0uMjk5LS43LS4xMzdaIiBmaWxsPSIjNEQ0RDREIi8+PC9nPjwvc3ZnPg==";

  const Cast = Scratch.Cast;
  const vm = Scratch.vm;
  const runtime = vm.runtime;

  if (!Scratch.vm.extensionManager.isExtensionLoaded("videoSensing")) {
    runtime.extensionManager.loadExtensionIdSync("videoSensing");
  }

  const canvasElement = document.createElement("canvas");
  const canUse = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  /* Deprecation Marker */
  let legacyMode = true;
  /* Marker End */
  let OGvideoID = -1;

  class CameraSensingPlus {
    constructor() {
      this.camSize = [640, 480];
      this.cutSize = [0, 0];
      this.camStyle = "user";
      this.scale = 100;
      this.cutoutDir = 90;
      this.softness = 10;
    }
    getInfo() {
      return {
        id: "CameraSensingPlusSP",
        name: "Camera Sensing+",
        color1: "#00b2a4",
        menuIconURI,
        blockIconURI,
        blocks: [
          { blockType: Scratch.BlockType.LABEL, text: "Video Sensing Compatible" },
          {
            opcode: "vidStatus",
            blockType: Scratch.BlockType.BOOLEAN,
            extensions: ["colours_pen"],
            blockIconURI: videoSensingURI,
            text: "is video on?"
          },
          {
            opcode: "videoTarget",
            blockType: Scratch.BlockType.COMMAND,
            extensions: ["colours_pen"],
            blockIconURI: videoSensingURI,
            text: "toggle video on [TARGET] [ON_OFF]",
            arguments: {
              ON_OFF: { type: Scratch.ArgumentType.STRING, menu: "onOffMenu" },
              TARGET: { type: Scratch.ArgumentType.STRING, menu: "targets" }
            }
          },
          {
            opcode: "captureVideo",
            blockType: Scratch.BlockType.REPORTER,
            extensions: ["colours_pen"],
            blockIconURI: videoSensingURI,
            text: "video frame data.URI",
            disableMonitor: true
          },
          { blockType: Scratch.BlockType.LABEL, text: "Non-Compatible" },
          { blockType: Scratch.BlockType.LABEL, text: "Camera Feed" },
          {
            opcode: "turnOnCamera",
            blockType: Scratch.BlockType.COMMAND,
            text: "turn camera [ON_OFF]",
            arguments: {
              ON_OFF: { type: Scratch.ArgumentType.STRING, menu: "onOffMenu" }
            }
          },
          {
            opcode: "whenCamera",
            blockType: Scratch.BlockType.EVENT,
            isEdgeActivated: false,
            text: "when camera turns [ON_OFF]",
            arguments: {
              ON_OFF: { type: Scratch.ArgumentType.STRING, menu: "onOffMenu" }
            }
          },
          {
            opcode: "captureWebcamFootage",
            blockType: Scratch.BlockType.REPORTER,
            text: "camera frame data.URI",
            disableMonitor: true
          },
          {
            opcode: "useCam",
            blockType: Scratch.BlockType.COMMAND,
            text: "use [TYPE] camera",
            arguments: {
              TYPE: { type: Scratch.ArgumentType.STRING, menu: "frontBack" }
            }
          },
          {
            opcode: "camStatus",
            blockType: Scratch.BlockType.BOOLEAN,
            text: "is camera on?"
          },
          {
            opcode: "hasBack",
            blockType: Scratch.BlockType.BOOLEAN,
            text: "has back camera?"
          },
          "---",
          {
            opcode: "setResolution",
            blockType: Scratch.BlockType.COMMAND,
            text: "set camera resolution to width [WIDTH] and height [HEIGHT]",
            arguments: {
              WIDTH: { type: Scratch.ArgumentType.NUMBER, defaultValue: 640 },
              HEIGHT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 480 }
            }
          },
          {
            opcode: "defaultRes",
            blockType: Scratch.BlockType.REPORTER,
            text: "default camera [W_H]",
            disableMonitor: true,
            arguments: {
              W_H: { type: Scratch.ArgumentType.STRING, menu: "widthHeight" }
            }
          },
          {
            opcode: "currentRes",
            blockType: Scratch.BlockType.REPORTER,
            text: "current camera [W_H]",
            disableMonitor: true,
            arguments: {
              W_H: { type: Scratch.ArgumentType.STRING, menu: "widthHeight" }
            }
          },
          /* Deprecation Marker */
          { blockType: Scratch.BlockType.LABEL, text: "Feed Visuals" },
          {
            func: "enableLegacy",
            blockType: Scratch.BlockType.BUTTON,
            hideFromPalette: !legacyMode,
            text: "Enable Legacy Blocks"
          },
          {
            opcode: "deleteColor",
            blockType: Scratch.BlockType.REPORTER,
            text: "remove color [COLOR] from [DATA_URI]",
            hideFromPalette: legacyMode,
            arguments: {
              COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: "#ff0000" },
              DATA_URI: { type: Scratch.ArgumentType.STRING, defaultValue: "insert-data.uri" }
            }
          },
          {
            opcode: "replaceColor",
            blockType: Scratch.BlockType.REPORTER,
            text: "replace color [COLOR] with [REPLACE_COLOR] from [DATA_URI]",
            hideFromPalette: legacyMode,
            arguments: {
              COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: "#ff0000" },
              REPLACE_COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: "#00ff00" },
              DATA_URI: { type: Scratch.ArgumentType.STRING, defaultValue: "insert-data.uri" }
            }
          },
          {
            opcode: "setSoftness",
            blockType: Scratch.BlockType.COMMAND,
            text: "set softness of color detection to [AMT]%",
            hideFromPalette: legacyMode,
            arguments: {
              AMT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
            }
          },
          "---",
          {
            opcode: "clipImage",
            blockType: Scratch.BlockType.REPORTER,
            text: "cut out [CUTOUT] from [MAIN]",
            hideFromPalette: legacyMode,
            arguments: {
              MAIN: { type: Scratch.ArgumentType.STRING, defaultValue: "data.uri-here" },
              CUTOUT: { type: Scratch.ArgumentType.STRING, defaultValue: "cutout-data.uri-here" }
            }
          },
          {
            opcode: "setCutout",
            blockType: Scratch.BlockType.COMMAND,
            text: "set cutout position to x [X] y [Y]",
            hideFromPalette: legacyMode,
            arguments: {
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }
            }
          },
          {
            opcode: "changeCutout",
            blockType: Scratch.BlockType.COMMAND,
            text: "change cutout position by x [X] y [Y]",
            hideFromPalette: legacyMode,
            arguments: {
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
            }
          },
          {
            opcode: "currentCut",
            blockType: Scratch.BlockType.REPORTER,
            text: "current cutout [POS]",
            disableMonitor: true,
            hideFromPalette: legacyMode,
            arguments: {
              POS: { type: Scratch.ArgumentType.STRING, menu: "positions" }
            }
          },
          "---",
          {
            opcode: "setScale",
            blockType: Scratch.BlockType.COMMAND,
            text: "set clipping size to [SIZE]%",
            hideFromPalette: legacyMode,
            arguments: {
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }
            }
          },
          {
            opcode: "changeScale",
            blockType: Scratch.BlockType.COMMAND,
            text: "change clipping size by [SIZE]",
            hideFromPalette: legacyMode,
            arguments: {
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
            }
          },
          {
            opcode: "currentScale",
            blockType: Scratch.BlockType.REPORTER,
            text: "clipping size",
            hideFromPalette: legacyMode
          },
          "---",
          {
            opcode: "setDirection",
            blockType: Scratch.BlockType.COMMAND,
            text: "set clipping direction to [ANGLE]",
            hideFromPalette: legacyMode,
            arguments: {
              ANGLE: { type: Scratch.ArgumentType.ANGLE, defaultValue: 90 }
            }
          },
          {
            opcode: "changeDirection",
            blockType: Scratch.BlockType.COMMAND,
            text: "change clipping direction by [ANGLE]",
            hideFromPalette: legacyMode,
            arguments: {
              ANGLE: { type: Scratch.ArgumentType.ANGLE, defaultValue: 15 }
            }
          },
          {
            opcode: "currentDir",
            blockType: Scratch.BlockType.REPORTER,
            hideFromPalette: legacyMode,
            text: "clipping direction"
          }
          /* Marker End */
        ],
        menus: {
          onOffMenu: ["on", "off"],
          widthHeight: ["width", "height"],
          positions: ["x", "y"],
          frontBack: [{ text: "front", value: "user" }, { text: "back", value: "environment" }],
          targets: { acceptReporters: true, items: "getTargets" }
        }
      };
    }

    // Helper Funcs
    /* Deprecation Marker */
    enableLegacy() { legacyMode = false; vm.extensionManager.refreshBlocks() }
    /* Marker End */

    getTargets() {
      const spriteNames = [
        { text: "myself", value: "_myself_" },
        { text: "Stage", value: "_stage_" }
      ];

      const targets = runtime.targets;
      for (let i = 1; i < targets.length; i++) {
        const target = targets[i];
        if (target.isOriginal) spriteNames.push({ text: target.getName(), value: target.getName() });
      }

      return spriteNames.length > 0 ? spriteNames : [""];
    }

    getWebcamFrame() {
      if (this.videoElement) {
        canvasElement.width = Math.abs(Cast.toNumber(this.camSize[0]));
        canvasElement.height = Math.abs(Cast.toNumber(this.camSize[1]));

        const ctx = canvasElement.getContext("2d");
        if (this.camSize[0] < 0) {
          ctx.translate(canvasElement.width, 0);
          ctx.scale(-1, 1);
        }
        if (this.camSize[1] < 0) {
          ctx.translate(0, canvasElement.height);
          ctx.scale(1, -1);
        }

        ctx.drawImage(this.videoElement, 0, 0, canvasElement.width, canvasElement.height);
        return canvasElement.toDataURL("image/png");
      }

      return "";
    }

    // Compatible Blocks
    vidStatus() {
      return runtime.ioDevices.video.videoReady;
    }

    videoTarget(args, util) {
      let target = args.TARGET === "_myself_" ? util.target : runtime.getSpriteTargetByName(args.TARGET);
      if (!target && args.TARGET !== "_stage_") return;
      if (OGvideoID === -1) OGvideoID = runtime.ioDevices.video._drawable;

      const toggle = args.ON_OFF === "on";
      if (args.TARGET === "_stage_") {
        const vidLayer = vm.renderer._allDrawables[OGvideoID];
        if (vidLayer) vidLayer.updateVisible(toggle);
      } else {
        const drawable = vm.renderer._allDrawables[target.drawableID];
        if (drawable.ogSkin === undefined) drawable.ogSkin = drawable._skin._id;

        if (toggle) drawable._skin = vm.renderer._allSkins[runtime.ioDevices.video._skinId];
        else {
          drawable._skin = vm.renderer._allSkins[drawable.ogSkin];
          target.updateAllDrawableProperties();

          // Fix scaling mismatches
          const oldScale = target.size;
          target.setSize(-1);
          target.setSize(oldScale);
        }
      }
    }

    captureVideo() {
      const imageData = runtime.ioDevices.video.getFrame({});
      if (imageData === null) return "";

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      canvas.width = imageData.width;
      canvas.height = imageData.height;
      context.putImageData(imageData, 0, 0);

      return canvas.toDataURL();
    }

    // Non-Compatible Blocks
    async turnOnCamera(args) {
      if (args.ON_OFF === "on") {
        if (!this.mediaStream) {
          try {
            this.mediaStream = "";
            if (canUse) {
              this.mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: { exact: this.camStyle } }
              });
            } else {
              this.mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            }

            this.videoElement = document.createElement("video");
            this.videoElement.srcObject = this.mediaStream;
            this.videoElement.play();
            runtime.startHats("CameraSensingPlusSP_whenCamera", { ON_OFF: "on" });
          } catch (error) {
            console.error("Error accessing the camera:", error);
          }
        }
      } else {
        if (this.mediaStream) {
          this.mediaStream.getTracks().forEach(track => track.stop());
          this.videoElement.remove();
          this.videoElement = null;
          this.mediaStream = null;
          runtime.startHats("CameraSensingPlusSP_whenCamera", { ON_OFF: "off" });
        }
      }
    }

    async useCam(args) {
      if (canUse) {
        this.camStyle = args.TYPE;
        await this.turnOnCamera({ ON_OFF: "off" });
        await this.turnOnCamera({ ON_OFF: "on" });
      } else {
        console.warn("Camera access denied.");
      }
    }

    setResolution(args) {
      this.camSize = [
        Cast.toNumber(args.WIDTH),
        Cast.toNumber(args.HEIGHT)
      ];
    }

    defaultRes(args) {
      if (!this.videoElement || !this.mediaStream) return "camera is not on";
      return this.videoElement[args.W_H === "width" ? "videoWidth" : "videoHeight"];
    }

    currentRes(args) {
      return this.camSize[args.W_H === "width" ? 0 : 1];
    }

    camStatus() {
      return Cast.toBoolean(this.videoElement || this.mediaStream);
    }

    hasBack() {
      return canUse;
    }

    captureWebcamFootage() {
      if (this.videoElement) return this.getWebcamFrame();
      else return "Camera is Off";
    }

    /* Deprecation Marker */
    // Legacy Blocks
    setCutout(e){this.cutSize=[Cast.toNumber(e.X),Cast.toNumber(e.Y)]}
    changeCutout(e){this.cutSize=[this.cutSize[0]+Cast.toNumber(e.X),this.cutSize[1]+Cast.toNumber(e.Y)]}
    currentCut(e){return this.cutSize["x"===e.POS?0:1]}

    setScale(e){this.scale=Cast.toNumber(e.SIZE)}
    changeScale(e){this.scale=this.scale+Cast.toNumber(e.SIZE)}

    setDirection(e){this.cutoutDir=Cast.toNumber(e.ANGLE)}
    changeDirection(e){let t=this.cutoutDir+Cast.toNumber(e.ANGLE);t>180&&(t=-180+Cast.toNumber(e.ANGLE)),t<-180&&(t=180+Cast.toNumber(e.ANGLE)),this.cutoutDir=t}

    currentScale(){return this.scale}
    currentDir(){return this.cutoutDir}

    setSoftness(e){this.softness=Cast.toNumber(e.AMT)}

    deleteColor(e){return this.replaceColor({...e,override:!0})}

    async replaceColor(t){if(!await Scratch.canFetch(t.DATA_URI))return"";let a=Cast.toRgbColorList(t.COLOR),o=Cast.toRgbColorList(t.REPLACE_COLOR||t.COLOR),r=document.createElement("canvas"),c=r.getContext("2d"),n=new Image,u=this.softness;return new Promise(e=>{n.onload=()=>{r.width=n.width,r.height=n.height,c.drawImage(n,0,0);let i=c.getImageData(0,0,r.width,r.height),l=i.data;for(let s=0;s<l.length;s+=4){let m=l[s],N=l[s+1],d=l[s+2];m>=a[0]-u&&m<=a[0]+u&&N>=a[1]-u&&N<=a[1]+u&&d>=a[2]-u&&d<=a[2]+u&&(l[s]=o[0],l[s+1]=o[1],l[s+2]=o[2],l[s+3]=void 0!==t.override?0:l[s+3])}c.putImageData(i,0,0),e(r.toDataURL("image/png"))},n.src=t.DATA_URI})}
    
    async clipImage(t){return await Scratch.canFetch(t.CUTOUT)&&await Scratch.canFetch(t.MAIN)?new Promise((e,i)=>{let a=new Image;a.onload=()=>{let i=new Image;i.onload=()=>{let t=document.createElement("canvas");t.width=a.width,t.height=a.height;let o=t.getContext("2d"),r=i.width+this.scale,c=i.height+this.scale,n=this.cutSize[0]+a.width/2-r/2,u=this.cutSize[1]-a.height/2+c/2;o.drawImage(a,0,0),o.globalCompositeOperation="destination-in",o.translate(n+r/2,-1*u+c/2),o.rotate((this.cutoutDir+270)*Math.PI/180),o.drawImage(i,-r/2,-c/2,r,c),o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",e(t.toDataURL("image/png"))},i.src=t.CUTOUT},a.src=t.MAIN}):""}
    /* Marker End */
  }

  Scratch.extensions.register(new CameraSensingPlus());
})(Scratch);