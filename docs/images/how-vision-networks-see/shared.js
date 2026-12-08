(()=>{const send=()=>{try{parent.postMessage({frame:window.name,h:Math.ceil(document.documentElement.scrollHeight)},'*')}catch(e){}};
new ResizeObserver(send).observe(document.body);addEventListener('load',send);
addEventListener('message',e=>{const d=e.data;if(d&&'theme' in d){if(d.theme)document.documentElement.dataset.theme=d.theme;else delete document.documentElement.dataset.theme;}});})();