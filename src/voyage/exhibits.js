export function exhibitsFor(port){return [...port.html.matchAll(/<h3>(.*?)<\/h3>([\s\S]*?)(?=<h3>|$)/g)].map(match=>({title:match[1],html:match[2]}))}
