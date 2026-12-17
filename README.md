# دليلي - دليل مسارات مترو القاهرة

واجهة عربية تبحث عن أقصر مسار بحسب عدد المحطات أو الوقت التقديري، مع واجهة خلفية Flask صغيرة.

## التشغيل المحلي

```powershell
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
python app.py --server
```

افتح `http://127.0.0.1:5000`.

بدون المعامل `--server` يعمل البرنامج كواجهة طرفية تفاعلية.

## الاختبارات

```powershell
python -m unittest -v
```
