En:
## Self Streaming Account

A small self-bot that keeps your Discord account online with a **Streaming** status. The activity name, the URL and the status are set in `index.js`.

**Warning: self-bots break Discord's Terms of Service. Using one can get your account banned. Use it at your own risk.**

### Setup

1. Install Node.js 18 or newer.
2. Install the library:

   ```
   npm install discord.js-selfbot-v13
   ```

3. Set your token as an environment variable:
   - Linux / macOS: `export DISCORD_TOKEN="your token"`
   - Windows (cmd): `set DISCORD_TOKEN=your token`
   - Windows (PowerShell): `$env:DISCORD_TOKEN="your token"`
4. Run it:

   ```
   node index.js
   ```

If `DISCORD_TOKEN` is missing, the script stops with a short message instead of starting.

### Customizing

Edit `index.js` to change the activity name, the type, the URL and the status.

Ar:
## تفعيل البث المباشر للحساب

سكربت صغير يخلي حسابك على ديسكورد يظهر أونلاين بحالة **بث مباشر**. اسم النشاط واللينك والحالة بتتعدل من ملف `index.js`.

**تحذير: الحسابات الذاتية (self-bot) مخالفة لشروط استخدام ديسكورد، وممكن تتسبب في حظر حسابك. الاستخدام على مسؤوليتك الخاصة.**

### التشغيل

1. نزّل Node.js إصدار 18 أو أحدث.
2. نزّل المكتبة:

   ```
   npm install discord.js-selfbot-v13
   ```

3. حط التوكن في متغير بيئة:
   - لينكس / ماك: `export DISCORD_TOKEN="التوكن"`
   - ويندوز (cmd): `set DISCORD_TOKEN=التوكن`
   - ويندوز (PowerShell): `$env:DISCORD_TOKEN="التوكن"`
4. شغّله:

   ```
   node index.js
   ```

لو متغير `DISCORD_TOKEN` مش موجود، السكربت بيوقف ويطبع رسالة قصيرة بدل ما يشتغل.

### التعديل

عدّل ملف `index.js` عشان تغيّر اسم النشاط ونوعه واللينك والحالة.
