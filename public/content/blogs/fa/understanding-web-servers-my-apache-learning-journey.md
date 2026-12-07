# آشنایی با وب‌سرورها: مسیر یادگیری Apache من
---

## وب‌سرور اصلاً چی هست؟

**وب‌سرور** (web server) در اصل یه برنامه‌ست که منابع (فایل‌هایی مثل صفحه‌های HTML، عکس‌ها و CSS) رو از طریق پروتکل **HTTP** (یا HTTPS) به دست کاربرها می‌رسونه. مثل گارسون رستوران بهش فکر کن: مشتری‌ها با درخواست‌هاشون میان و سرور چیزی که سفارش دادن رو براشون میاره.

وقتی یه چیزی مثل `google.com` رو توی مرورگرت تایپ می‌کنی، پشت صحنه این اتفاق‌ها میفته:
- کلاینت‌ها (همون مرورگر تو) از طریق آدرس IP (یا اسم دامنه) به سرور می‌رسن
- با **TCP** وصل می‌شن
- اگه HTTPS استفاده بشه، قبل از اینکه هیچ داده‌ی HTTP‌ای رد و بدل بشه، یه handshake از نوع TLS/SSL انجام می‌شه

**نمونه‌هایی از وب‌سرور:** Apache (که توی این دوره تمرکزم روشه) و nginx (که خیلی وقت‌ها به عنوان load-balancer یا reverse proxy استفاده می‌شه).

```mermaid
graph LR
    A["مرورگر شما"] -->|"درخواست HTTP"| B["وب‌سرور Apache"]
    B -->|"فایل‌ها رو تحویل می‌ده"| A
    B <--> C["فایل‌های روی دیسک"]
```

**هدف من اینجا:** با **پیکربندی** (configuration) و رفتار پایه‌ی Apache آشنا بشم تا وقتی یه فایل config آپاچی رو باز می‌کنم گم نشم. می‌خوام بخش‌های مهمش رو بشناسم و بفهمم واقعاً چیکار می‌کنن.

## پیکربندی Apache واقعاً چطوری کار می‌کنه

آپاچی یه ساختار ماژولار باحال داره. یه فایل پیکربندی اصلی هست (که معمولاً اسمش `apache2.conf` یا `httpd.conf` ـه) و کلی فایل پیکربندی فرعی که توش کشیده می‌شن. مثل اینه که یه دستور پخت اصلی داشته باشی که برای بخش‌های مختلف غذا به کارت‌های دستور پخت دیگه ارجاع می‌ده.

آپاچی از چیزایی به اسم **directive** (دستورالعمل) استفاده می‌کنه. اینا در اصل فرمان‌های پیکربندی‌ان که تنظیمات رو عوض می‌کنن. دو تا directive خیلی به‌دردبخور از نوع include که یاد گرفتم:

### فرق Include و IncludeOptional

- `Include`: یه فایل config دیگه رو بدون هیچ شرطی وارد می‌کنه
- `IncludeOptional`: یه فایل config دیگه رو **اگه وجود داشته باشه** وارد می‌کنه (اگه نباشه خطا نمی‌ده)

یه مثال ساده:
```apache
IncludeOptional sites-enabled/*.conf
```

یعنی «همه‌ی فایل‌هایی که با `sites-enabled/*.conf` جور درمیان رو، اگه وجود دارن، لود کن.» خیلی تمیزه، نه؟

```mermaid
graph TD
    A["فایل اصلی apache2.conf"] --> B["ports.conf<br/>دستورهای Listen"]
    A --> C["sites-enabled/*.conf<br/>هاست‌های مجازی"]
    A --> D["mods-enabled/*.conf<br/>ماژول‌ها"]
    A --> E["conf-enabled/*.conf<br/>تنظیمات اضافه"]
```

## directive‌های مهمی که باید یاد می‌گرفتم

بذار تک‌تک directive‌ها رو با مثال‌های ساده‌ای که واقعاً قابل فهم باشن برات توضیح بدم:

### دستور DocumentRoot: جایی که فایل‌های سایتت زندگی می‌کنن

این همون پوشه‌ایه که فایل‌های سرو‌شونده توشن. در اصل پوشه‌ی ریشه برای درخواست‌ها.

```apache
DocumentRoot "/var/www/site1"
```

طرز کارش اینه: اگه کاربر `/` رو درخواست کنه و آپاچی `/var/www/site1/index.html` رو پیدا کنه، همون فایل رو برمی‌گردونه. به همین سادگی!

بذار یه مثال مشخص بزنم:
- یکی توی مرورگرش `http://mysite.com/about.html` رو تایپ می‌کنه
- آپاچی می‌ره سراغ `/var/www/site1/about.html`
- اگه فایل باشه ← فایل رو با `200 OK` می‌فرسته
- اگه نباشه ← `404 Not Found` می‌فرسته

**نکته‌ی امنیتی OWASP که یاد گرفتم:** فایل‌های حساس رو بیرون از `DocumentRoot` نگه دار. فایل‌های `.env`، بکاپ دیتابیس یا کلیدهای خصوصی رو توی document root نذار که ملت بتونن بهشون دسترسی پیدا کنن!

### دستور ServerName: هویت سایتت

این اسم هاست (hostname) برای یه virtual host ـه (برای هاست‌های مجازی مبتنی بر اسم استفاده می‌شه).

```apache
ServerName example.com
```

اینو مثل کارت شناسایی سایتت در نظر بگیر. وقتی چند تا سایت روی یه سرور باشن، آپاچی از این استفاده می‌کنه تا بفهمه طرف می‌خواد به کدوم سایت برسه.

### دستور Listen: باز کردن در

این به آپاچی می‌گه روی کدوم IP و پورت اتصال قبول کنه.

```apache
Listen 80
Listen 443
# یا به یه IP مشخص وصلش کن:
Listen 192.0.2.10:8080
```

پورت 80 برای HTTP معمولیه و پورت 443 برای HTTPS (همون امنه). مثال IP مشخص وقتی به درد می‌خوره که سرورت چند تا کارت شبکه (network interface) داشته باشه.

### دستور ErrorLog: وقتی یه چیزی خراب می‌شه

این مسیریه که لاگ‌های خطا اونجا ریخته می‌شن.

```apache
ErrorLog ${APACHE_LOG_DIR}/site1-error.log
```

**نکته‌ی OWASP:** لاگ‌ها رو برای ممیزی و بررسی حوادث امنیتی نگه دار. ولی از فایل‌های لاگ در برابر دسترسی غیرمجاز هم محافظت کن. نمی‌خوای مهاجم‌ها لاگ‌هات رو بخونن و از سیستمت سر دربیارن!

### دوباره Include و IncludeOptional، چون مهمن

همونطور که بالا گفتم: فایل‌های config خارجی رو وارد می‌کنن. `IncludeOptional` اگه فایل نباشه جلوی خطا رو می‌گیره.

```apache
Include /etc/apache2/common.conf
IncludeOptional /etc/apache2/sites-enabled/*.conf
```

این برای مرتب کردن پیکربندی فوق‌العاده به درد می‌خوره. به جای یه فایل غول‌پیکر، می‌تونی همه چیز رو منطقی تیکه‌تیکه کنی.

### بلوک Directory: نگهبان‌های امنیتی

این یه بلوکه که directive‌ها رو روی یه پوشه از فایل‌سیستم اعمال می‌کنه. برای کنترل دسترسی، option‌ها و override‌ها خیلی کاربردیه.

```apache
<Directory "/var/www/site1">
    Options -Indexes +FollowSymLinks
    AllowOverride None
    Require all granted
</Directory>
```

بذار هر قسمتش رو باز کنم:
- `Options -Indexes`: لیست شدن محتوای پوشه رو غیرفعال می‌کنه (برای امنیت مهمه!)
- `AllowOverride None`: override‌های `.htaccess` رو غیرفعال می‌کنه (برای قابل پیش‌بینی بودن توصیه می‌شه)
- `Require all granted`: به همه اجازه‌ی دسترسی می‌ده

**دید امنیتی OWASP:** هیچ‌وقت `Indexes` رو فعال نکن، مگه اینکه واقعاً بخوای ملت محتوای پوشه‌هات رو بگردن. محدود کردن `AllowOverride` هم سطح حمله‌ت رو کم می‌کنه.

### بلوک Files: کنترل در سطح فایل

این محدوده‌ی directive‌های داخلش رو بر اساس الگوی اسم فایل مشخص می‌کنه.

```apache
<Files ~ "\.env$">
    Require all denied
</Files>
```

این مثال دسترسی به هر فایل `.env` رو می‌بنده. برای امن نگه داشتن متغیرهای محیطی که پسورد دیتابیس و کلیدهای API توشونه خیلی مهمه!

یه مثال به‌دردبخور دیگه:
```apache
<Files ~ "\.git">
    Require all denied
</Files>
```

این دسترسی به فایل‌های مخزن git رو که ممکنه اطلاعات حساس داشته باشن می‌بنده.

### بلوک IfModule: پیکربندی شرطی

این directive‌های داخلش رو فقط وقتی اعمال می‌کنه که یه ماژول لود شده باشه.

```apache
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options "nosniff"
</IfModule>
```

خیلی خوبه، چون اگه یکی ماژول headers رو نصب نداشته باشه، config خراب نمی‌شه و فقط از این بخش رد می‌شه.

## بقیه‌ی directive‌ها و تنظیمات به‌دردبخوری که کشف کردم

اینا چند تا مورد مهم دیگه‌ان که وسط یادگیری بهشون برخوردم:

- دستور `ServerTokens Prod`: اطلاعاتی که توی هدرهای پاسخ سرور لو می‌ره رو کم می‌کنه (شناسایی مشخصات سرورت برای مهاجم‌ها سخت‌تر می‌شه)
- دستور `ServerSignature Off`: امضای سرور رو توی صفحه‌های خطا غیرفعال می‌کنه (بازم اطلاعات کمتر برای مهاجم)
- دستور `CustomLog`: فرمت و محل لاگ دسترسی رو تعریف می‌کنه
- دستور `Timeout`: مهلت درخواست (چقدر برای درخواست‌های کند صبر کنه)
- دستورهای `KeepAlive`/`MaxKeepAliveRequests`: تنظیم اتصال‌های پایدار (مربوط به کارایی)

**نکته‌ی OWASP:** کم کردن اثر انگشت سرور (server fingerprinting) ارزش اطلاعاتی که مهاجم موقع شناسایی به دست میاره رو پایین میاره. خلاصه هرچی کمتر از تنظیماتت بدونن، پیدا کردن آسیب‌پذیری براشون سخت‌تره.

## هاست‌های مجازی (Virtual Hosts): چند تا سایت، یه سرور

این یکی از باحال‌ترین چیزایی بود که یاد گرفتم! virtual host‌ها بهت اجازه می‌دن چند تا دامنه رو روی یه سرور (با همون IP و پورت) میزبانی کنی. بیشتر شرکت‌های هاستینگ از همین روش استفاده می‌کنن.

دو نوع رایج داریم:
- **هاست مجازی مبتنی بر اسم (Name-based)**: چند تا hostname از یه IP و پورت مشترک استفاده می‌کنن و آپاچی با هدر `Host` هاست مجازی درست رو انتخاب می‌کنه
- **هاست مجازی مبتنی بر IP (IP-based)**: هر هاست آدرس IP جدا داره (این روزا کمتر رایجه)

```mermaid
graph TD
    A["یه درخواست می‌رسه<br/>پورت 80"] --> B{"هدر Host کدومه؟"}
    B -->|site1.example| C["سایت ۱ رو سرو کن<br/>DocumentRoot: /var/www/site1"]
    B -->|site2.example| D["سایت ۲ رو سرو کن<br/>DocumentRoot: /var/www/site2"]
    B -->|blog.example| E["وبلاگ رو سرو کن<br/>DocumentRoot: /var/www/blog"]
    B -->|"هیچ‌کدوم"| F["هاست مجازی پیش‌فرض"]
```

### یه مثال ساده از هاست مجازی مبتنی بر اسم در Apache

اینجوری دو تا سایت مختلف رو روی یه سرور راه انداختم:

**سایت ۱:** `/etc/apache2/sites-available/site1.conf`
```apache
<VirtualHost *:80>
    ServerName site1.example
    ServerAlias [www.site1.example](https://www.site1.example)
    DocumentRoot /var/www/site1
    ErrorLog ${APACHE_LOG_DIR}/site1-error.log
    CustomLog ${APACHE_LOG_DIR}/site1-access.log combined
    <Directory /var/www/site1>
        Options -Indexes +FollowSymLinks
        AllowOverride None
        Require all granted
    </Directory>
</VirtualHost>
```

**سایت ۲:** `/etc/apache2/sites-available/site2.conf`
```apache
<VirtualHost *:80>
    ServerName site2.example
    DocumentRoot /var/www/site2
    ErrorLog ${APACHE_LOG_DIR}/site2-error.log
    CustomLog ${APACHE_LOG_DIR}/site2-access.log combined
</VirtualHost>
```

برای فعال کردن هر دو سایت (روی سیستم‌های Debian/Ubuntu):
```bash
sudo a2ensite site1 && sudo a2ensite site2 && sudo systemctl reload apache2
```

اگه Debian/Ubuntu استفاده نمی‌کنی هم ایده همونه: فایل virtual host رو بنداز توی پیکربندیت و آپاچی رو reload کن.

**نکته‌ی OWASP:** هر virtual host باید لاگ‌های جدا و حداقل ماژول‌های فعال رو داشته باشه. برای همه‌ی هاست‌های مجازی از HTTPS استفاده کن. این روزا واقعاً هیچ بهونه‌ای برای استفاده نکردنش نیست!

## وقتی یکی سایتت رو باز می‌کنه چه اتفاقی میفته؟

بذار کل مسیر رو از اول تا آخر برات بگم، وقتی یکی (اسمشو بذاریم ممد) می‌خواد بره به `google.com`. این مثال رو با مرحله‌های واضح باز می‌کنم:

```mermaid
sequenceDiagram
    participant Mamad as مرورگر ممد
    participant DNS as سرور DNS
    participant Apache as سرور Apache
    participant Files as فایل‌سیستم
    participant App as سرور اپلیکیشن<br/>(PHP/Python/etc)

    Mamad->>DNS: آی‌پی google.com چیه؟
    DNS->>Mamad: بیا اینم آی‌پی: 172.217.14.206
    Note over DNS,Mamad: جلوی DNS spoofing رو می‌شه با DNSSEC گرفت
    
    Mamad->>Apache: دست‌دادن TCP (SYN, SYN-ACK, ACK)
    Apache->>Mamad: اتصال برقرار شد
    
    Note over Mamad,Apache: اگه HTTPS باشه: handshake مربوط به TLS/SSL اینجا انجام می‌شه<br/>توافق روی رمزنگاری و اعتبارسنجی گواهی
    
    Mamad->>Apache: GET / HTTP/1.1<br/>Host: google.com
    
    Apache->>Apache: قبول اتصال روی آدرس Listen
    Apache->>Apache: پیدا کردن VirtualHost با ServerName/ServerAlias
    Apache->>Apache: تبدیل مسیر درخواست به مسیر فایل زیر DocumentRoot
    Apache->>Apache: اعمال قوانین Directory/Files/IfModule، احراز هویت و rewrite‌ها
    
    alt درخواست فایل استاتیک
        Apache->>Files: دنبال فایل توی DocumentRoot بگرد
        Files->>Apache: فایل پیدا شد/نشد
        Apache->>Mamad: 200 OK + فایل یا 404 Not Found
    else محتوای داینامیک
        Apache->>App: بفرست برای سرور اپلیکیشن
        App->>Apache: پاسخ تولیدشده
        Apache->>Mamad: 200 OK + محتوای تولیدشده
    end
    
    Apache->>Apache: ثبت دسترسی توی access.log و خطاها توی error.log
    Mamad->>Mamad: مرورگر صفحه رو نمایش می‌ده
    Note over Mamad: ممکنه برای عکس‌ها، JS و CSS درخواست‌های دیگه هم بفرسته
```

**توضیح مرحله‌به‌مرحله با جزئیات:**

1. **جستجوی DNS**: مرورگر ممد از DNS آدرس `google.com` رو می‌پرسه ← یه آدرس IP می‌گیره
   *نکته‌ی OWASP:* جلوی DNS spoofing رو می‌شه با DNSSEC و استفاده از resolver‌های مورد اعتماد گرفت

2. **دست‌دادن TCP**: مرورگر یه اتصال TCP به اون IP روی پورت 80/443 باز می‌کنه (SYN, SYN-ACK, ACK)

3. **دست‌دادن TLS/SSL** (اگه HTTPS باشه): روی رمزنگاری توافق می‌کنن، گواهی اعتبارسنجی می‌شه و یه کانال امن برقرار می‌شه

4. **درخواست HTTP**: مرورگر یه درخواست HTTP مثل `GET / HTTP/1.1` با هدر `Host: google.com` می‌فرسته

5. **پردازش توسط Apache**:
   - اتصال رو روی آدرس `Listen` قبول می‌کنه
   - VirtualHost رو با `ServerName`/`ServerAlias` پیدا می‌کنه، وگرنه می‌ره سراغ هاست مجازی پیش‌فرض
   - مسیر درخواست رو به یه مسیر فایل زیر `DocumentRoot` تبدیل می‌کنه، یا درخواست رو می‌فرسته به backend (proxy، fastcgi و غیره)
   - قوانین directory/File/IfModule، احراز هویت، rewrite‌ها و کنترل‌های دسترسی رو اعمال می‌کنه
   - فایل استاتیک رو تحویل می‌ده، یا می‌فرسته برای سرور اپلیکیشن (PHP، Python و غیره) و جواب رو می‌گیره

6. **پاسخ و لاگ‌گیری**: آپاچی پاسخ HTTP رو برمی‌گردونه، هدرها رو تنظیم می‌کنه و دسترسی‌ها و خطاها رو لاگ می‌کنه

7. **مرورگر صفحه رو نمایش می‌ده** و ممکنه برای عکس‌ها، JavaScript و CSS درخواست‌های اضافه بفرسته و کل این مسیر رو برای هر منبع تکرار کنه

## دستور DocumentRoot: نگاشت فایل‌ها واقعاً چطوری کار می‌کنه

بذار یه مثال خیلی ساده از این نگاشت بزنم:

اگه virtual host تو این باشه:
```apache
<VirtualHost *:80>
    ServerName site1.example
    DocumentRoot /var/www/site1
</VirtualHost>
```

و یکی این درخواست رو بفرسته:
- **درخواست**: `GET /images/logo.png HTTP/1.1` با `Host: site1.example`
- **آپاچی دنبال این می‌گرده**: `/var/www/site1/images/logo.png`
- **اگه فایل باشه** ← `200 OK` و محتوای فایل رو می‌فرسته
- **اگه نباشه** ← `404 Not Found` می‌فرسته (مگه اینکه قوانین دیگه‌ای rewrite‌ش کنن)

```mermaid
graph LR
    A["درخواست: /images/logo.png"] --> B["DocumentRoot: /var/www/site1"]
    B --> C["مسیر کامل: /var/www/site1/images/logo.png"]
    C --> D{"فایل وجود داره؟"}
    D -->|"آره"| E["200 OK + محتوای فایل"]
    D -->|"نه"| F["404 Not Found"]
```

**نکته‌ی OWASP:** فقط فایل‌های عمومی رو توی `DocumentRoot` بذار. کد اپلیکیشن که نباید مستقیم سرو بشه، باید بیرونش باشه (یا با پیکربندی ازش محافظت بشه).

## شیرجه‌ی عمیق توی امنیت (همون داستان‌های OWASP)

اینجاست که از دید امنیتی قضیه واقعاً جالب می‌شه:

### آپاچی با سطح دسترسی‌ها چیکار می‌کنه

آپاچی معمولاً **با کاربر root شروع می‌شه** تا بتونه پورت‌های ممتاز (مثل 80 و 443) رو بگیره، بعد با `setuid`/پایین آوردن سطح دسترسی پروسه، سوییچ می‌کنه به یه کاربر بدون دسترسی ویژه (معمولاً `www-data` یا `apache`). این رفتار کاملاً عادی و مورد انتظاره!

معنی `setuid` اینه: اجازه می‌ده یه برنامه با سطح دسترسی صاحبش اجرا بشه. پس پروسه‌ی والد آپاچی از دسترسی root برای گرفتن پورت 80 استفاده می‌کنه، ولی پروسه‌های worker که واقعاً به درخواست‌ها رسیدگی می‌کنن با کاربرهای بدون دسترسی ویژه اجرا می‌شن. طراحی هوشمندانه‌ایه!

### مالکیت و مجوزهای فایل

این برای من یه نکته‌ی آموزشی بزرگ بود:

- مالک فایل‌های وب باید یه کاربر deploy باشه
- کاری کن کاربر آپاچی از طریق گروه بتونه بخوندشون
- هیچ‌وقتِ هیچ‌وقت از `chmod 777` استفاده نکن (مثل اینه که در خونه‌ت رو باز بذاری)

دستور نمونه:
```bash
chown -R deploy:deploy /var/www/site1
chmod -R 644 /var/www/site1  # فایل‌ها برای مالک و گروه قابل خوندن
chmod -R 755 /var/www/site1  # پوشه‌ها برای مالک و گروه قابل اجرا
```

### اقدامات امنیتی ضروری

**ماژول‌های غیرضروری رو غیرفعال کن:** ماژول کمتر = سطح حمله‌ی کوچیک‌تر. فقط چیزی که لازم داری رو لود کن.

**از فایروال اپلیکیشن وب (WAF) استفاده کن:** یه چیزی مثل `mod_security` برای محافظت بیشتر.

**مطمئن شو تنظیمات TLS به‌روزه:** رمزنگاری‌های (cipher) قوی، گواهی از مراجع صدور گواهی معتبر، و فعال کردن HSTS (HTTP Strict Transport Security).

### تنظیم هدرهای امنیتی

این هدرهای امنیتی رو اضافه کن تا از کاربرهات محافظت کنی:

```apache
<IfModule mod_headers.c>
    # جلوگیری از حمله‌های حدس زدن نوع MIME
    Header always set X-Content-Type-Options "nosniff"
    
    # جلوگیری از حمله‌های clickjacking
    Header always set X-Frame-Options "SAMEORIGIN"
    
    # کنترل نشت اطلاعات referrer
    Header always set Referrer-Policy "no-referrer-when-downgrade"
    
    # فعال کردن فیلتر XSS مرورگر
    Header always set X-XSS-Protection "1; mode=block"
    
    # سیاست امنیت محتوا (ساده شروع کن، بعد سفت‌ترش کن)
    Header always set Content-Security-Policy "default-src 'self'"
    
    # اجبار به HTTPS (فقط برای سایت‌های HTTPS)
    Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
</IfModule>
```

بذار بگم هر کدوم چیکار می‌کنه:
- هدر **X-Content-Type-Options**: نمی‌ذاره مرورگرها نوع فایل رو حدس بزنن (که می‌شه ازش سوءاستفاده کرد)
- هدر **X-Frame-Options**: نمی‌ذاره سایتت توی frame سایت‌های دیگه جاسازی بشه (محافظت در برابر clickjacking)
- هدر **Referrer-Policy**: کنترل می‌کنه چه اطلاعات referrer‌ای برای سایت‌های دیگه فرستاده بشه
- هدر **X-XSS-Protection**: فیلتر XSS داخلی مرورگر رو فعال می‌کنه
- هدر **Content-Security-Policy**: کنترل می‌کنه مرورگر چه منابعی رو می‌تونه لود کنه (خیلی قدرتمنده!)
- هدر **Strict-Transport-Security**: مرورگرها رو مجبور می‌کنه برای سایتت از HTTPS استفاده کنن

### تنظیمات امنیتی اضافه

**غیرفعال کردن لیست پوشه‌ها و override‌های .htaccess:**
```apache
<Directory "/var/www">
    Options -Indexes +FollowSymLinks
    AllowOverride None
    Require all denied
</Directory>

<Directory "/var/www/html">  
    Require all granted
</Directory>
```

**بستن دسترسی به فایل‌های حساس:**
```apache
# بستن پوشه‌های کنترل نسخه
<DirectoryMatch "\.git">
    Require all denied
</DirectoryMatch>

# بستن الگوهای رایج فایل‌های حساس
<FilesMatch "^\.">
    Require all denied
</FilesMatch>

<Files ~ "\.(env|log|ini|conf|bak)$">
    Require all denied
</Files>
```

**مخفی کردن اطلاعات سرور:**
```apache
ServerTokens Prod
ServerSignature Off
```

**آپاچی و ماژول‌ها رو به‌روز نگه دار:** این حیاتیه، چون وصله‌های امنیتی مرتب منتشر می‌شن.

## چک‌لیست امنیتی کامل من

اینم چک‌لیست امنیتی جمع‌وجوری که الان استفاده می‌کنم:

- ✅ غیرفعال کردن لیست پوشه‌ها: `Options -Indexes`
- ✅ غیرفعال کردن server token‌ها: `ServerTokens Prod` و `ServerSignature Off`
- ✅ استفاده از `AllowOverride None` (پیکربندی مرکزی رو به `.htaccess` ترجیح بده)
- ✅ محدود کردن دسترسی با بلوک‌های `<Directory>` و `<Files>`
- ✅ استفاده از `mod_headers` برای تنظیم هدرهای امنیتی
- ✅ استفاده از `mod_security` (WAF) اگه در دسترسه
- ✅ پیکربندی TLS قوی (غیرفعال کردن نسخه‌های قدیمی TLS/SSL)
- ✅ وصله کردن منظم آپاچی و همه‌ی ماژول‌ها
- ✅ محافظت از فایل‌های لاگ و پیاده‌سازی چرخش لاگ (log rotation)
- ✅ نگه داشتن اطلاعات محرمانه بیرون از `DocumentRoot`
- ✅ تنظیم درست مالکیت و مجوز فایل‌ها
- ✅ لود کردن فقط ماژول‌های لازم

## مثال‌های سریع برای هر directive

بذار برای هر directive‌ای که گفتم یه مثال سریع و واضح بزنم:

**مثال DocumentRoot:**
```apache
DocumentRoot "/var/www/html"
# حالا درخواست‌های / توی /var/www/html/ دنبالش می‌گردن
```

**مثال ServerName:**
```apache
ServerName mysite.example
# این virtual host به mysite.example جواب می‌ده
```

**مثال Listen:**
```apache
Listen 443
# آپاچی اتصال‌های HTTPS رو روی پورت 443 قبول می‌کنه
```

**مثال ErrorLog:**
```apache
ErrorLog /var/log/apache2/error.log  
# خطاها توی این فایل نوشته می‌شن
```

**مثال Include/IncludeOptional:**
```apache
IncludeOptional conf.d/*.conf
# همه‌ی فایل‌های .conf توی conf.d/ رو اگه وجود دارن لود کن
```

**مثال Directory:**
```apache
<Directory "/var/www/html">
    Options -Indexes
    Require all granted
</Directory>
# لیست پوشه نشون داده نمی‌شه، ولی دسترسی به فایل‌ها مجازه
```

**مثال Files:**
```apache
<Files "secret.txt">
    Require all denied
</Files>  
# هیچ‌کس نمی‌تونه به secret.txt دسترسی داشته باشه
```

**مثال IfModule:**
```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
</IfModule>
# بازنویسی URL رو فقط وقتی فعال کن که ماژولش لود شده باشه
```

## واژه‌نامه: اصطلاح‌های کلیدی که باید یاد می‌گرفتم

- **وب‌سرور (Web server)**: نرم‌افزاری که محتوای وب رو از طریق HTTP(S) ارائه می‌ده
- **ریشه‌ی اسناد (DocumentRoot)**: پوشه‌ای که فایل‌های عمومی توشن
- **هاست مجازی (Virtual host)**: پیکربندی‌ای که به یه hostname (دامنه) سرویس می‌ده
- **دستورالعمل (Directive)**: یه فرمان پیکربندی (مثل `Listen` یا `ServerName`)
- **اصطلاح setuid**: اجرای کد با مجوزهای مالک برنامه (وقتی آپاچی سطح دسترسیش رو پایین میاره استفاده می‌شه)
- **پورت‌های ممتاز (Privileged ports)**: پورت‌های شبکه‌ی کمتر از 1024 (برای گرفتنشون root لازمه)
- **پروتکل TLS/SSL**: پروتکل‌های رمزنگاری که HTTP رو تبدیل به HTTPS می‌کنن
- **فایروال WAF**: فایروال اپلیکیشن وب، یه لایه‌ی امنیتی اضافه
- **سیاست HSTS**: همون HTTP Strict Transport Security که مرورگرها رو مجبور به استفاده از HTTPS می‌کنه

## چیزی که با خودم می‌برم

یاد گرفتن پیکربندی آپاچی اونقدرا هم که فکر می‌کردم ترسناک نیست. نکته‌های کلیدی‌ای که دستم اومد:

1. **همه چیز درباره‌ی نگاشت فایله**: آپاچی URL‌ها رو می‌گیره و به فایل‌های روی دیسک وصلشون می‌کنه
2. **امنیت باید از همون اول توی کار باشه**: هر directive پیامدهای امنیتی داره
3. **هاست‌های مجازی فوق‌العاده قدرتمندن**: یه سرور می‌تونه کلی سایت مختلف رو میزبانی کنه
4. **لاگ‌ها حیاتی‌ان**: هم برای دیباگ و هم برای پایش امنیتی
5. **اصل حداقل دسترسی همه جا صدق می‌کنه**: فقط به چیزی که لازمه دسترسی بده

دید امنیتی OWASP قضیه رو خیلی جذاب‌تر از صرفِ «اینجوری فایل سرو کن» می‌کنه. وقتی به هر تنظیم از نگاه مهاجم فکر می‌کنی، تصمیم‌های خیلی بهتری می‌گیری.

ذوق دارم این دانش رو توی پروژه‌های واقعی به کار ببرم و یادگیری امنیت وب رو ادامه بدم. قدم بعدی: رفتن عمیق‌تر توی امنیت سطح اپلیکیشن!

---

## کارت مرجع سریع

**directive‌های ضروری:**
```apache
DocumentRoot "/var/www/html"        # جایی که فایل‌ها هستن
ServerName mysite.example           # هویت سایت
Listen 443                         # پورتی که روش گوش می‌ده
ErrorLog /path/to/error.log        # ثبت خطاها
```

**واجبات امنیتی:**
```apache
Options -Indexes                   # بدون لیست پوشه
ServerTokens Prod                 # مخفی کردن اطلاعات سرور
AllowOverride None               # غیرفعال کردن .htaccess
Require all denied              # به طور پیش‌فرض دسترسی بسته
```

**قالب virtual host:**
```apache
<VirtualHost *:80>
    ServerName example.com
    DocumentRoot /var/www/example
    ErrorLog ${APACHE_LOG_DIR}/example-error.log
    CustomLog ${APACHE_LOG_DIR}/example-access.log combined
</VirtualHost>
```

این سفر توی دنیای آپاچی حسابی چشمام رو باز کرد، و امیدوارم به اشتراک گذاشتن مسیر یادگیریم به بقیه‌ای که تازه دارن با پیکربندی وب‌سرور شروع می‌کنن کمک کنه!

