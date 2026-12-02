// 预览用示例：与参考截图同一段代码
interface User {
  id: string;
  name: string;
  email: string;
}

const config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  debug: true,
  headers: { "Content-Type": "application/json" },
};

async function fetchUser(id: string): Promise<User | null> {
  const url = `${config.apiUrl}/v2/users/${id}`;
  const res = await fetch(url);

  if (!res.ok) return null;

  return res.json();
}

// 说明：关键字 const/async/function/interface → 粉紫
// 变量 config/url/res → 浅蓝紫；属性 apiUrl/timeout/debug → 暖橙
// 字符串 → 淡黄；数字与函数名 → 青绿；类型 Promise/User/string → 天蓝
// return → 紫色，和声明类关键字区分开
export { config, fetchUser };