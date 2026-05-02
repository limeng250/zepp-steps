const axios = require('axios');

const config = {
  account: '17260026015',
  password: 'meng20010908', // 改成你自己的Zepp Life密码！
  steps: 25000
};

async function run() {
  try {
    console.log('正在登录 Zepp Life...');
    const login = await axios.post('https://api-cn.huami.com/v1/auth/login', {
      account: config.account,
      password: config.password,
      country_code: 'CN',
      grant_type: 'password'
    });

    const token = login.data.access_token;
    console.log('✅ 登录成功！正在修改步数...');

    await axios({
      method: 'post',
      url: 'https://api-mifit-cn.huami.com/v1/user/step/update',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      data: {
        steps: config.steps,
        time: Math.floor(Date.now() / 1000)
      }
    });

    console.log(`🎉 成功！步数已设置为 ${config.steps} 步`);
  } catch (err) {
    console.error('❌ 失败：', err.response?.data || err.message);
  }
}

run();
