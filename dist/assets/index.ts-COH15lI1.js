chrome.runtime.onInstalled.addListener(()=>{console.log("知乎转Markdown Plus 已安装")});chrome.runtime.onMessage.addListener((e,o,n)=>{e.action==="downloadMarkdown"&&n({success:!0})});
