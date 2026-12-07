# آشنایی با URL و HTTP: شیرجه‌ی عمیق من توی دنیای ارتباطات وب
توی پست‌های قبلی وبلاگم داشتیم اصول پایه‌ی امنیت وب و شبکه رو بررسی می‌کردیم. امروز ذوق دارم چیزایی که درباره‌ی URL و HTTP کشف کردم رو باهاتون به اشتراک بذارم، همون آجرهای سازنده‌ای که وب رو سر پا نگه می‌دارن. وقتی فهمیدم پشت هر درخواست ساده‌ی وب که می‌فرستیم چقدر عمق هست، واقعاً مخم سوت کشید!

بذارین چیزایی که یاد گرفتم رو قدم به قدم براتون بگم، و باور کنین آخرش URL و درخواست‌های HTTP رو با یه چشم کاملاً دیگه می‌بینین.

## آدرس‌های URL: پیچیده‌تر از چیزی که فکر می‌کنی

یه چیزی که منو غافلگیر کرد این بود که URL‌ها فقط آدرس‌های ساده نیستن. در واقع ساختار خیلی دقیقی دارن، و فهمیدن این ساختار هم برای توسعه‌ی وب و هم برای امنیت حیاتیه.

### کالبدشکافی یه URL

اولین باری که سینتکس کامل URL رو یاد گرفتم، از اینکه این همه جزء داره شوکه شدم:

```
<schema>://<user>:<password>@<host>:<port>/<path>?<query>#<frag>
```

بذار با یه مثال واقعی بازش کنم. فرض کن رفیقمون ممد داره وارد داشبورد داخلی شرکتش می‌شه:

```
https://mamad:secret123@company.internal:8080/dashboard/reports?year=2024&dept=sales#summary
```

معنی هر قسمتش اینه:

```mermaid
graph TD
    A["URL کامل"] --> B["Schema: https"]
    A --> C["User: mamad"]
    A --> D["Password: secret123"]
    A --> E["Host: company.internal"]
    A --> F["Port: 8080"]
    A --> G["Path: /dashboard/reports"]
    A --> H["Query: year=2024&dept=sales"]
    A --> I["Fragment: #summary"]
    
    B --> B1["پروتکل اتصال"]
    C --> C1["اختیاری، برای احراز هویت"]
    D --> D1["اختیاری، برای احراز هویت"]
    E --> E1["باید به آدرس IP ترجمه بشه"]
    F --> F1["اختیاری، مقدار پیش‌فرض داره"]
    G --> G1["مسیر فایل یا پوشه"]
    H --> H1["جفت‌های کلید و مقدار"]
    I --> I1["فقط سمت کلاینت"]
```

**بخش Schema یعنی https**: بهمون می‌گه داریم از پروتکل HTTPS استفاده می‌کنیم. مثال‌های دیگه‌ش `http`، `ftp`، `dns` و غیره‌ان.

**بخش User (mamad) و Password (secret123)**: اینا اطلاعات احراز هویت اختیاری‌ان. بیشتر سایت‌های امروزی دیگه از این روش استفاده نمی‌کنن چون امن نیست: اطلاعات ورود توی URL معلومه!

**بخش Host یعنی company.internal**: این تنها قسمتیه که اختیاری نیست! باید چیزی باشه که بشه به یه آدرس IP تبدیلش کرد.

**بخش Port یعنی 8080**: یه چیزی که برام جالب بود اینه که هر پروتکلی یه پورت پیش‌فرض داره. HTTP از 80 و HTTPS از 443 استفاده می‌کنه. ولی اگه لازم باشه می‌تونی یه پورت دیگه مشخص کنی.

**اسلش سوم سرنوشت‌ساز**: اون `/` بعد از پورت فوق‌العاده مهمه! نشون می‌ده اطلاعات هاست کجا تموم می‌شه و وب‌سرور از کجا کار رو تحویل می‌گیره. هرچی قبل از این اسلشه با اتصال TCP مدیریت می‌شه و هرچی بعدشه کار وب‌سروره.

**بخش Path یعنی /dashboard/reports**: می‌تونه فایل یا پوشه باشه. یه نکته‌ی کلیدی که یاد گرفتم: از دید وب‌سرور در واقع همه چیز فایله، ولی وظیفه‌ی سروره که بفهمه باید باهاش چیکار کنه.

**بخش Query یعنی ?year=2024&dept=sales**: اینا جفت‌های کلید و مقدارن که با `&` از هم جدا می‌شن. علامت `?` پایان مسیر و شروع پارامترهای query رو مشخص می‌کنه.

**بخش Fragment یعنی #summary**: اینش باحاله: این قسمت هیچ‌وقت برای سرور فرستاده نمی‌شه! فقط سمت کلاینت می‌مونه. بهترین مثالش: وقتی روی یه لینک توی فهرست مطالب یه صفحه کلیک می‌کنی و می‌پره به یه بخش، اون fragment ـه که داره با ID المنت کار می‌کنه.

### فرایند تجزیه‌ی URL

بذار نشونت بدم وقتی ممد یه URL وارد می‌کنه چه اتفاقی میفته:

```mermaid
sequenceDiagram
    participant U as کاربر (ممد)
    participant B as مرورگر
    participant DNS as سرور DNS
    participant S as وب‌سرور
    
    U->>B: URL رو تایپ می‌کنه
    B->>B: اجزای URL رو تجزیه می‌کنه
    B->>DNS: هاست رو به IP تبدیل کن
    DNS->>B: آدرس IP رو برمی‌گردونه
    B->>B: درخواست HTTP رو می‌سازه
    B->>S: درخواست HTTP رو می‌فرسته (بدون fragment)
    S->>B: پاسخ HTTP رو می‌فرسته
    B->>B: fragment رو برای پرش توی صفحه پردازش می‌کنه
    B->>U: صفحه رو نشون می‌ده
```

### پتانسیل حمله (هشدار امنیتی!)

حالا اینجاست که از دید امنیتی قضیه واقعاً جالب می‌شه. این URL رو ببین که طبق قوانین سینتکس URL کاملاً معتبره:

```
http://http://http://@http://http://?http://#http://
```

اینو که دیدم مخم ترکید! این یه نمونه از حمله‌های URL confusion (گیج کردن با URL) ـه. مهاجم‌ها از این جور URL‌های بدشکل ولی از نظر فنی معتبر استفاده می‌کنن تا:
- فیلترهای URL رو دور بزنن
- منطق تجزیه رو گیج کنن
- کاربرها رو درباره‌ی مقصد واقعی‌شون گول بزنن
- از تفاوت رفتار parser‌های مختلف با URL سوءاستفاده کنن

## پروتکل HTTP: زبون وب

وقتی مرورگر URL رو تجزیه کرد، باید با وب‌سرور ارتباط برقرار کنه. اینجاست که HTTP وارد می‌شه، و پسر، خیلی بیشتر از چیزی که اولش فکر می‌کردم توشه!

### یه مکالمه‌ی دو قسمتی

ارتباط HTTP مثل یه مکالمه‌ی ساختارمنده:
- **پیام درخواست (Request)**: چیزی که مرورگرمون می‌سازه و می‌فرسته
- **پیام پاسخ (Response)**: چیزی که از سرور پس می‌گیریم

بذار نشونت بدم چه شکلیه:

```mermaid
graph LR
    subgraph "درخواست HTTP"
        A["خط درخواست"]
        B["هدرها"]
        C["بدنه"]
    end
    
    subgraph "پاسخ HTTP"
        D["خط وضعیت"]
        E["هدرها"]
        F["بدنه"]
    end
    
    A --> D
    B --> E
    C --> F
```

### خط درخواست: جمله‌ی شروع

خط درخواست دقیقاً این ساختار رو داره:
```
Method SP Request-URL SP HTTP-Version CRLF
```

بذار با درخواست داشبورد ممد بازش کنم:

```http
GET /dashboard/reports?year=2024&dept=sales HTTP/1.1
```

**بخش Method (اینجا GET)**: همون فعل HTTP که به سرور می‌گه چه کاری انجام بده. رایج‌هاش اینان:
- `GET`: گرفتن داده
- `POST`: فرستادن داده برای ساختن یه چیزی
- `DELETE`: حذف یه منبع
- `HEAD`: مثل GET ولی فقط هدرها رو برمی‌گردونه (بدون بدنه)

**بخش SP (فاصله)**: جداکننده‌ای که پروتکل تعریف کرده، یعنی کاراکتر ASCII شماره‌ی 32.

**بخش Request-URL**: مسیر و query از URL اصلی‌مون.

**بخش HTTP-Version**: معمولاً HTTP/1.1 یا HTTP/2.

**بخش CRLF**: کدهای ASCII 13 + 10 (carriage return + line feed). اینجوری HTTP می‌فهمه خط تموم شده.

### خط وضعیت: جواب سرور

سرور با یه خط وضعیت جواب می‌ده:
```
HTTP-Version SP Status-Code SP Reason-Phrase CRLF
```

مثال:
```http
HTTP/1.1 200 OK
```

طراحی کدهای وضعیت نابغه‌وارانه‌ست:
- **دسته‌ی 2xx**: موفقیت (مثل 200 OK)
- **دسته‌ی 3xx**: تغییر مسیر (مثل 301 Moved Permanently)
- **دسته‌ی 4xx**: خطای کلاینت (مثل 404 Not Found)
- **دسته‌ی 5xx**: خطای سرور (مثل 500 Internal Server Error)

رقم اول درجا بهت می‌گه با کدوم دسته طرفی!

### هدرها: جادوی فراداده

هدرها اطلاعات اضافه‌ای‌ان که همراه درخواست‌ها و پاسخ‌ها فرستاده می‌شن. ساختارشون اینه:
```
field-name ":" [field-value] CRLF
```

یه نکته‌ی حیاتی که یاد گرفتم: هدرها و بدنه با یه خط خالی از هم جدا می‌شن (CRLF CRLF). این دو تا خط‌شکستن پشت سر هم توی کل HTTP یه قانون همگانیه. parser‌ها اینجوری می‌فهمن «هدرها تموم شد، از اینجا بدنه شروع می‌شه.»

بذار چند تا هدر ضروری رو با مثال نشونت بدم:

```http
GET /dashboard/reports HTTP/1.1
Host: company.internal:8080
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
Referer: https://company.internal:8080/dashboard/
Cookie: session_id=abc123; user_pref=dark_mode
Content-Length: 0
```

**هدر HOST**: اختیاری نیست! هاست سرور رو مشخص می‌کنه. همین هدره که virtual hosting رو ممکن می‌کنه، یعنی چند تا سایت روی یه سرور.

**هدر Referer**: نشون می‌ده ممد از کجا اومده (صفحه‌ی قبلی).

**هدر User-Agent**: مرورگر و سیستم ممد رو معرفی می‌کنه.

**هدر Cookie**: کوکی‌های ذخیره‌شده رو از مرورگر برای سرور می‌فرسته.

**هدر Content-Length**: اندازه‌ی بدنه‌ی درخواست/پاسخ بر حسب بایت.

توی پاسخ‌ها ممکنه اینا رو ببینی:

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Set-Cookie: new_session=xyz789; HttpOnly; Secure
Location: https://company.internal:8080/dashboard/reports/2024
Content-Length: 1234
```

**هدر Content-Type**: به مرورگر می‌گه این داده از چه نوعیه.

**هدر Set-Cookie**: سرور به مرورگر می‌گه یه کوکی ذخیره کن.

**هدر Location**: برای redirect استفاده می‌شه و به مرورگر می‌گه بعدش کجا بره.

### مثال کامل از یه تراکنش HTTP

بذار همه‌ش رو با دسترسی ممد به داشبورد کنار هم بچینم:

```mermaid
sequenceDiagram
    participant B as مرورگر
    participant S as سرور
    
    Note over B,S: مرحله‌ی درخواست
    B->>S: GET /dashboard/reports?year=2024 HTTP/1.1
    B->>S: Host: company.internal:8080
    B->>S: User-Agent: Mozilla/5.0...
    B->>S: Cookie: session_id=abc123
    B->>S: [خط خالی]
    
    Note over B,S: مرحله‌ی پاسخ
    S->>B: HTTP/1.1 200 OK
    S->>B: Content-Type: text/html
    S->>B: Content-Length: 2048
    S->>B: Set-Cookie: last_visit=2024-09-14
    S->>B: [خط خالی]
    S->>B: <html>...محتوای داشبورد...</html>
```

### پیامدهای امنیتی

چیزی که واقعاً چشمامو باز کرد این بود که هدرهای HTTP می‌تونن مسیر حمله باشن:

**تزریق هدر (Header Injection)**: اگه ورودی کاربر درست پاکسازی نشه، مهاجم‌ها می‌تونن هدرهای مخرب تزریق کنن.

**حمله‌های هدر Host**: دستکاری هدر Host می‌تونه به cache poisoning (مسموم کردن کش) یا password reset poisoning (مسموم کردن لینک بازیابی رمز) برسه.

**جعل User-Agent**: مهاجم‌ها می‌تونن خودشون رو جای مرورگرها یا سیستم‌های دیگه جا بزنن.

**امنیت کوکی**: کوکی‌هایی که flag‌های `HttpOnly` و `Secure` رو ندارن، در برابر XSS و حمله‌ی مرد میانی (man-in-the-middle) آسیب‌پذیرن.

## مثال‌ها و کدهای عملی

بذار نشونت بدم توی موقعیت‌های مختلف چطور با URL و HTTP کار کنی:

### کار با URL توی JavaScript

```javascript
// تجزیه‌ی یه URL
const url = new URL('https://mamad:secret@company.internal:8080/dashboard?year=2024#summary');

console.log(url.protocol);  // 'https:'
console.log(url.username);  // 'mamad'  
console.log(url.password);  // 'secret'
console.log(url.hostname);  // 'company.internal'
console.log(url.port);      // '8080'
console.log(url.pathname);  // '/dashboard'
console.log(url.search);    // '?year=2024'
console.log(url.hash);      // '#summary'

// تغییر پارامترهای query
url.searchParams.set('dept', 'sales');
url.searchParams.append('active', 'true');
console.log(url.toString()); // URL به‌روزشده با پارامترهای جدید
```

### درخواست HTTP با هدر (Python)

```python
import requests

# درخواست داشبورد ممد
url = 'https://company.internal:8080/dashboard/reports'
headers = {
    'User-Agent': 'MyApp/1.0',
    'Accept': 'application/json',
    'Cookie': 'session_id=abc123'
}
params = {
    'year': '2024',
    'dept': 'sales'
}

response = requests.get(url, headers=headers, params=params)

print(f"Status Code: {response.status_code}")
print(f"Headers: {response.headers}")
print(f"Content: {response.text}")
```

### ساختن دستی درخواست HTTP

```python
# ساخت درخواست خام HTTP
def build_http_request(method, path, host, headers=None, body=None):
    request_line = f"{method} {path} HTTP/1.1\r\n"
    
    # هدر Host اجباریه
    host_header = f"Host: {host}\r\n"
    
    # اضافه کردن هدرهای دلخواه
    header_lines = ""
    if headers:
        for name, value in headers.items():
            header_lines += f"{name}: {value}\r\n"
    
    # هدر Content-Length برای بدنه
    content_length = ""
    if body:
        content_length = f"Content-Length: {len(body)}\r\n"
    
    # خط خالی هدرها رو از بدنه جدا می‌کنه
    blank_line = "\r\n"
    
    # سر هم کردن درخواست کامل
    request = request_line + host_header + header_lines + content_length + blank_line
    
    if body:
        request += body
        
    return request

# مثال استفاده
http_request = build_http_request(
    method="GET",
    path="/dashboard/reports?year=2024",
    host="company.internal:8080",
    headers={
        "User-Agent": "CustomClient/1.0",
        "Accept": "text/html"
    }
)

print(http_request)
```

## ملاحظات امنیتی در همه‌ی بخش‌ها

هرچی بیشتر درباره‌ی URL و HTTP یاد گرفتم، پیامدهای امنیتیش برام مثل روز روشن شد:

### مشکلات امنیتی URL
- **تغییر مسیر باز (Open Redirect)**: URL‌های مخربی که کاربر رو به سایت مهاجم می‌فرستن
- **حمله‌ی SSRF (Server-Side Request Forgery)**: گول زدن سرور تا به سیستم‌های داخلی درخواست بفرسته
- **گیج کردن با URL (URL Confusion)**: استفاده از URL‌های بدشکل برای دور زدن فیلترها

### هدرهای امنیتی HTTP
```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
```

### بهترین روش‌هایی که یاد گرفتم
1. همیشه ورودی‌های URL رو اعتبارسنجی و پاکسازی کن
2. همه جا از HTTPS استفاده کن
3. احراز هویت درست‌وحسابی پیاده کن (نه از طریق URL)
4. flag‌های امنیتی کوکی رو تنظیم کن
5. همه‌ی هدرها رو سمت سرور اعتبارسنجی کن
6. از هدرهای Content Security Policy استفاده کن

## راهنمای مرجع سریع

اینم برگه‌ی تقلب من برای URL و HTTP:

### اجزای URL
```
<schema>://<user>:<password>@<host>:<port>/<path>?<query>#<frag>
```

### متدهای رایج HTTP
- `GET`: گرفتن داده
- `POST`: ساختن/ارسال داده
- `PUT`: به‌روزرسانی/جایگزینی داده
- `DELETE`: حذف داده
- `HEAD`: فقط گرفتن هدرها
- `OPTIONS`: گرفتن متدهای در دسترس

### دسته‌بندی کدهای وضعیت HTTP
- `1xx`: اطلاع‌رسانی
- `2xx`: موفقیت
- `3xx`: تغییر مسیر
- `4xx`: خطای کلاینت
- `5xx`: خطای سرور

### هدرهای ضروری
- `Host`: سرور مقصد (اجباری)
- `User-Agent`: شناسایی کلاینت
- `Content-Type`: فرمت داده
- `Content-Length`: اندازه‌ی بدنه
- `Cookie`: داده‌ی ذخیره‌شده سمت کلاینت
- `Authorization`: اطلاعات احراز هویت

### ساختار پیام HTTP
```
خط درخواست/وضعیت
Header: value
Another-Header: value
[خط خالی]
محتوای بدنه (اختیاری)
```

## جمع‌بندی

این شیرجه‌ی عمیق توی URL و HTTP واقعاً چشمامو باز کرد که پشت هر درخواست وب چقدر پیچیدگی خوابیده. چیزی که شبیه یه کلیک ساده یا لود شدن یه صفحه‌ست، شامل تجزیه‌ی ظریف، ارتباط ساختارمند و کلی ملاحظه‌ی امنیتیه.

نکته‌های کلیدی برای من اینا بودن:
- URL‌ها خیلی پیچیده‌تر از چیزی‌ان که در ظاهر به نظر میان
- HTTP یه پروتکل با ساختار قشنگ و قوانین واضحه
- ملاحظات امنیتی توی تار و پود هر دو مفهوم تنیده شده
- فهمیدن این اصول پایه هم برای توسعه و هم برای امنیت حیاتیه

دفعه‌ی بعد که یه URL تایپ کردی یا یه درخواست HTTP دیدی، دقیقاً می‌دونی زیر کاپوت چه خبره! توی پست بعدیم می‌رم سراغ اینکه سرورها واقعاً چطوری این درخواست‌ها رو پردازش می‌کنن و چه جادویی توی backend اتفاق میفته.

کدوم چیز درباره‌ی URL و HTTP بیشتر از همه غافلگیرت کرد؟ خیلی دوست دارم نظرت رو بشنوم!
