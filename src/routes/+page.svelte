<script>
  export const ssr = false;
  export const prerender = false;

  import { onMount } from "svelte";

  let canvas;
  let stage;

  function init() {
    canvas = document.getElementById("canvas");

    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const exportRoot = new lib.dvdSim();
    stage = new createjs.Stage(canvas);
    stage.addChild(exportRoot);
    stage.update();

    createjs.Ticker.setFPS(lib.properties.fps);
    createjs.Ticker.addEventListener("tick", stage);
  }

  onMount(() => {
    init();
  });

  window.addEventListener("resize", () => {
    if (!canvas || !stage) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stage.update();
  });
</script>

<div id="LayoutFlash">
  <canvas id="canvas"></canvas>
</div>

<style>
  html,
  body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  #LayoutFlash {
    position: absolute;
    inset: 0;
  }

  #canvas {
    width: 100%;
    height: 100%;
    background: black;
  }
</style>