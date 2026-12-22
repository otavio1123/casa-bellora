import axeCore from "axe-core";

export async function runAxe(container: Element = document.body) {
  return axeCore.run(container);
}
