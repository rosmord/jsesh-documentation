import { configureJSesh } from "./jsesh-web/jsesh/jsesh.js";
const datafolder = new URL('./jsesh-web/jsesh/data/', import.meta.url);
configureJSesh({ glyphsUrl: datafolder.toString() });
