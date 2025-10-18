# CORS Configuration Fix - Backend Required

## 🔴 Current Problem

Your frontend at `http://192.168.1.150:81` is being blocked by CORS policy.

**Error in Browser Console:**
```
Access to XMLHttpRequest at 'https://apiconnect.voxprosolutions.com:8095/api/v1/...'
from origin 'http://192.168.1.150:81' has been blocked by CORS policy:
No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

**Affected APIs:**
- ❌ `GET /api/v1/messages` - 404 Not Found + CORS
- ❌ `GET /api/v1/communication/whatsapp/contacts/{phone}/profile` - 404 Not Found + CORS
- ❌ `PUT /api/v1/messages/{id}/status` - 404 Not Found + CORS
- ❌ `GET /api/v1/communication/whatsapp/messages/agent/{id}` - CORS blocked
- ❌ `GET /api/v1/contacts` - CORS blocked

---

## ✅ Solution 1: Update Backend CORS Config (CodeIgniter 4)

### File: `/var/www/html/vconnect_waba/app/Config/Cors.php`

```php
<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

class Cors extends BaseConfig
{
    /**
     * Allowed origins (domains)
     */
    public array $allowedOrigins = [
        'http://localhost:81',
        'http://127.0.0.1:81',
        'http://192.168.1.150:81',  // ← ADD THIS LINE
        'https://your-production-domain.com' // Add production domain too
    ];

    /**
     * Allowed HTTP headers
     */
    public array $allowedHeaders = [
        'Content-Type',
        'Authorization',
        'X-Requested-With',
        'X-Tenant-ID',
        'Accept'
    ];

    /**
     * Allowed HTTP methods
     */
    public array $allowedMethods = [
        'GET',
        'POST',
        'PUT',
        'PATCH',
        'DELETE',
        'OPTIONS'
    ];

    /**
     * Allow credentials (cookies, authorization headers)
     */
    public bool $allowCredentials = true;

    /**
     * Max age for preflight requests (in seconds)
     */
    public int $maxAge = 7200; // 2 hours

    /**
     * Headers exposed to the browser
     */
    public array $exposedHeaders = [
        'Authorization',
        'X-Total-Count'
    ];
}
```

### Enable CORS Middleware

**File:** `/var/www/html/vconnect_waba/app/Config/Filters.php`

```php
public array $globals = [
    'before' => [
        'cors', // ← Add this line
        'honeypot',
        // other filters...
    ],
    'after' => [
        'toolbar',
        // other filters...
    ],
];
```

---

## ✅ Solution 2: Apache .htaccess (Alternative)

### File: `/var/www/html/vconnect_waba/public/.htaccess`

Add at the **top** of the file:

```apache
# ============================================
# CORS Configuration
# ============================================

# Allow specific origin
Header always set Access-Control-Allow-Origin "http://192.168.1.150:81"

# Allow methods
Header always set Access-Control-Allow-Methods "GET, POST, PUT, PATCH, DELETE, OPTIONS"

# Allow headers
Header always set Access-Control-Allow-Headers "Content-Type, Authorization, X-Tenant-ID, X-Requested-With, Accept"

# Allow credentials
Header always set Access-Control-Allow-Credentials "true"

# Preflight cache duration
Header always set Access-Control-Max-Age "7200"

# Handle OPTIONS preflight requests
RewriteEngine On
RewriteCond %{REQUEST_METHOD} OPTIONS
RewriteRule ^(.*)$ $1 [R=200,L]

# ============================================
# End CORS Configuration
# ============================================
```

---

## ✅ Solution 3: Nginx Configuration (Alternative)

### File: `/etc/nginx/sites-available/vconnect-waba`

Add inside your `server` block:

```nginx
server {
    listen 8095 ssl;
    server_name apiconnect.voxprosolutions.com;

    # ... SSL certificates ...

    location /api {
        # CORS headers
        add_header 'Access-Control-Allow-Origin' 'http://192.168.1.150:81' always;
        add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Tenant-ID, X-Requested-With, Accept' always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
        add_header 'Access-Control-Max-Age' '7200' always;

        # Handle OPTIONS preflight
        if ($request_method = 'OPTIONS') {
            add_header 'Access-Control-Allow-Origin' 'http://192.168.1.150:81' always;
            add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
            add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Tenant-ID, X-Requested-With, Accept' always;
            add_header 'Access-Control-Allow-Credentials' 'true' always;
            add_header 'Access-Control-Max-Age' '7200' always;
            add_header 'Content-Length' '0';
            add_header 'Content-Type' 'text/plain';
            return 204;
        }

        # Your existing PHP config
        try_files $uri $uri/ /index.php?$query_string;
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
    }
}
```

Then restart Nginx:
```bash
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🔧 Apply the Fix

### Step 1: Choose ONE solution above
- **Recommended:** Solution 1 (CodeIgniter Config)
- Use Solution 2 if you don't want to modify CodeIgniter
- Use Solution 3 if using Nginx

### Step 2: Restart Web Server

**Apache:**
```bash
sudo systemctl restart apache2
# or
sudo service apache2 restart
```

**Nginx:**
```bash
sudo systemctl restart nginx
# or
sudo service nginx restart
```

**PHP-FPM (if using):**
```bash
sudo systemctl restart php8.1-fpm
```

### Step 3: Clear Browser Cache
1. Press `Ctrl + Shift + Delete`
2. Select "Cached images and files"
3. Click "Clear data"

### Step 4: Verify Fix

1. Open browser console (F12)
2. Navigate to: `http://192.168.1.150:81/app/whatsapp`
3. Click on any contact
4. **Expected Result:** No CORS errors
5. **You should see:**
   ```
   ✅ Contacts fetched: {...}
   ✅ Messages fetched: {...}
   📸 Contact data sample (first contact): {...}
   ```

---

## 📋 Missing Backend Endpoints (404 Errors)

These endpoints need to be implemented in your CodeIgniter backend:

### 1. Get Messages by Phone Number
```
Endpoint: GET /api/v1/messages
Parameters: ?phone_number_id={phone}&limit=50&offset=0

Current Status: 404 Not Found
Location: app/Controllers/Api/MessageController.php
Method: getMessages()
```

### 2. Get Contact WhatsApp Profile
```
Endpoint: GET /api/v1/communication/whatsapp/contacts/{phoneNumber}/profile

Expected Response:
{
  "success": true,
  "data": {
    "profile_picture_url": "https://...",
    "whatsapp_name": "John Doe",
    "about": "Hey there! I am using WhatsApp."
  }
}

Current Status: 404 Not Found
Location: app/Controllers/Api/WhatsAppController.php
Method: getContactProfile($phoneNumber)
```

### 3. Update Message Status
```
Endpoint: PUT /api/v1/messages/{messageId}/status
Body: { "status": "ACTIVE" }

Expected Response:
{
  "success": true,
  "message": "Status updated successfully"
}

Current Status: 404 Not Found
Location: app/Controllers/Api/MessageController.php
Method: updateStatus($messageId)
```

---

## 🎯 Quick Test Commands

### Test CORS with curl:
```bash
curl -i -X OPTIONS \
  -H "Origin: http://192.168.1.150:81" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: Content-Type, Authorization" \
  https://apiconnect.voxprosolutions.com:8095/api/v1/contacts
```

**Expected Headers in Response:**
```
Access-Control-Allow-Origin: http://192.168.1.150:81
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization, X-Tenant-ID
```

### Test Contacts API:
```bash
curl -i -X GET \
  -H "Origin: http://192.168.1.150:81" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  https://apiconnect.voxprosolutions.com:8095/api/v1/contacts
```

---

## 📞 Support

If CORS is still not working after applying the fix:

1. **Check Backend Logs:**
   ```bash
   tail -f /var/www/html/vconnect_waba/writable/logs/log-*.php
   ```

2. **Check Apache/Nginx Error Logs:**
   ```bash
   # Apache
   tail -f /var/log/apache2/error.log

   # Nginx
   tail -f /var/log/nginx/error.log
   ```

3. **Verify PHP Module (Apache):**
   ```bash
   sudo a2enmod headers
   sudo systemctl restart apache2
   ```

4. **Test with Postman/Insomnia** to verify backend is working

---

## ✅ After CORS Fix

Once CORS is fixed, the WhatsApp Web interface will:

✅ Load real contacts from database
✅ Show real messages
✅ Display profile pictures (if available in API)
✅ Show contact names from database
✅ Update message status (NEW → ACTIVE)
✅ Real-time WebSocket updates

**No mock data is used anywhere in the code!**
