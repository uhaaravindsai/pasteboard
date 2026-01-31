const res = await fetch("/api/health");

if (!res.ok) {
  const text = await res.text();
  console.error("API error:", text);
  return;
}

const text = await res.text();
const data = text ? JSON.parse(text) : {};
console.log(data);

