document.getElementById("sendBtn").addEventListener("click", async () => {
  const statusDiv = document.getElementById("status");

  chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
    const tab = tabs[0];
    const url = tab.url;

    // Supported URLs check
    if (
      !url.includes("linkedin.com/in/") &&
      !url.includes("instagram.com/")
    ) {
      statusDiv.innerText = "❌ Unsupported page";
      return;
    }

    // Execute script inside the page
    chrome.scripting.executeScript(
      {
        target: { tabId: tab.id },
        func: () => document.documentElement.outerHTML
      },
      async (results) => {
        const html = results[0].result;

        try {
          const res = await fetch("http://localhost:3000/scrape-profile", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ url, html })
          });

          const data = await res.json();
          statusDiv.innerText = "✅ Sent successfully";
          console.log(data);
        } catch (err) {
          statusDiv.innerText = "❌ Backend error";
        }
      }
    );
  });
});
