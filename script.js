const copyBlock = document.querySelector('.copy-block');

if (copyBlock) {
  copyBlock.innerHTML = `
    <h2>Point, line, triangle, tetrahedron</h2>
    <p>This scaffold will hold the scroll-driven geometry and the narrative copy for the tetrachromacy visualization.</p>
    <p>Next steps: add D3 geometry for each act, scroll-trigger behavior, and media assets for trichromat, dichromat, and tetrachromat scenes.</p>
  `;
}
