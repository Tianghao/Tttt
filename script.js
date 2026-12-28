fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`加载收藏仓库失败：${response.status}`);
    }
    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — 收藏于 ${event.starred}`;
      list.appendChild(item);
    });
  })
  .catch((error) => {
    const list = document.querySelector("#starred");
    const item = document.createElement("li");
    item.textContent = error.message;
    list.appendChild(item);
  });