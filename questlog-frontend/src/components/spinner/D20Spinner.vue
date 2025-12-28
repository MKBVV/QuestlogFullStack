<script setup lang="ts">
// D20 dice rolling animation component
</script>

<template>
  <div class="flex items-center justify-center py-12">
    <style scoped>
      @keyframes roll-d20 {
        0% {
          transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg);
        }
        25% {
          transform: rotateX(720deg) rotateY(360deg) rotateZ(180deg);
        }
        50% {
          transform: rotateX(1440deg) rotateY(720deg) rotateZ(360deg);
        }
        75% {
          transform: rotateX(2160deg) rotateY(1080deg) rotateZ(540deg);
        }
        100% {
          transform: rotateX(2880deg) rotateY(1440deg) rotateZ(720deg);
        }
      }

      .d20-dice {
        animation: roll-d20 2s infinite ease-out;
        perspective: 1000px;
        transform-style: preserve-3d;
      }

      .d20-face {
        width: 60px;
        height: 60px;
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 24px;
        border: 2px solid #1e40af;
        background: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
        color: white;
      }
    </style>

    <div
      class="d20-dice"
      style="position: relative; width: 60px; height: 60px; transform-style: preserve-3d"
    >
      <div class="d20-face" style="transform: translateZ(30px)">20</div>
      <div class="d20-face" style="transform: rotateY(180deg) translateZ(30px)">1</div>
      <div class="d20-face" style="transform: rotateY(90deg) translateZ(30px)">5</div>
      <div class="d20-face" style="transform: rotateY(-90deg) translateZ(30px)">16</div>
      <div class="d20-face" style="transform: rotateX(90deg) translateZ(30px)">10</div>
      <div class="d20-face" style="transform: rotateX(-90deg) translateZ(30px)">11</div>
    </div>
  </div>
</template>
