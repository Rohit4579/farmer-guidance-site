# API Fetching Debug Guide

## How to Debug API Issues

### 1. **Check Console Logs** 
Open browser DevTools (F12) → Console tab to see detailed error messages:
- ❌ Red errors = Real problems
- ✅ Green checkmarks = Successful API calls
- 🔄 Loading indicators = API in progress

### 2. **Common Issues & Solutions**

#### **Issue: API Key Missing**
```
❌ API Key not found in .env
```
**Solution:** Check `.env` file has these lines:
```
VITE_WEATHER_KEY=905e5cacd3b14169963190712262101
VITE_DATA_GOV_KEY=579b464db66ec23bdd000001b5b2fb33207548b956efda7e43cfd643
```

#### **Issue: Network Timeout**
```
Request failed with status code ECONNABORTED
```
**Solution:** API servers are slow/offline. Try:
- Refresh page after 30 seconds
- Check internet connection
- The APIs might be down temporarily

#### **Issue: CORS Error**
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** The external API doesn't allow requests from your domain. 
- Weather API: Should work (supports CORS)
- Data.gov.in: Might have CORS issues - may need backend proxy

#### **Issue: Invalid Resource ID**
```
❌ Response data: {"error": "Not found"}
```
**Solution:** The Data.gov.in resource ID might be deprecated. Check:
- Market Prices: `9ef84268-d588-465a-a308-a864a43d0070`
- Check if ID is still valid on [Data.gov.in](https://data.gov.in)

### 3. **Pages to Debug**

| Page | API | Expected Logs |
|------|-----|---------------|
| **Weather** | weatherapi.com | `🔄 Fetching weather for: [city]` → `✅ Weather data fetched` |
| **Market Prices** | data.gov.in | `🔄 Fetching market prices` → `✅ Market data loaded: X records` |
| **Schemes** | data.gov.in | `🔄 Fetching schemes` → `✅ Total schemes loaded: X` |

### 4. **Test API Directly**

Try these in browser console:

**Weather API:**
```javascript
fetch('https://api.weatherapi.com/v1/forecast.json?key=905e5cacd3b14169963190712262101&q=Mumbai&days=1')
  .then(r => r.json())
  .then(d => console.log(d))
  .catch(e => console.error(e))
```

**Data.gov Market Prices:**
```javascript
fetch('https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=579b464db66ec23bdd000001b5b2fb33207548b956efda7e43cfd643&format=json&limit=10')
  .then(r => r.json())
  .then(d => console.log(d))
  .catch(e => console.error(e))
```

### 5. **Check Environment Variables**

Add this to browser console to see what's loaded:
```javascript
console.log(import.meta.env)
```

Look for:
- `VITE_WEATHER_KEY` 
- `VITE_DATA_GOV_KEY`

---

## Next Steps

1. **Open DevTools** (F12)
2. **Go to Console tab**
3. **Refresh page** (Ctrl+R)
4. **Check for red ❌ errors**
5. **Share error messages** so we can fix them

The logs will tell you exactly what's wrong!
