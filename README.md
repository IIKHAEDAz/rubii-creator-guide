# Rubii Creator Guide

หน้าเว็บคู่มือ Creator ของ Rubii โทน cute luxury พร้อม responsive layout สำหรับมือถือ แท็บเล็ต และเดสก์ท็อป

## Run locally

เปิด `index.html` ได้โดยตรง หรือใช้ static server:

```bash
python3 -m http.server 4173
```

จากนั้นเปิด `http://127.0.0.1:4173`

## Deploy with GitHub Pages

โปรเจกต์นี้มี workflow ที่ `.github/workflows/pages.yml` แล้ว เมื่อ push ไปที่ branch `main` ระบบจะ deploy เป็น GitHub Pages อัตโนมัติ

ใน GitHub repository ให้เปิด:

`Settings → Pages → Source: GitHub Actions`

ภาพตัวละครโหลดจาก URL ภายนอกที่กำหนดไว้ใน `index.html`
