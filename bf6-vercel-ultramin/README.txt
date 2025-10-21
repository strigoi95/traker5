ULTRA-MIN Vercel Functions
==========================
Rutas:
- /api/hello      -> test de funciones
- /api/envcheck   -> comprueba TRN_API_KEY
- /api/bf6        -> proxy BF6 (Tracker.gg)

Deploy:
1) Sube este ZIP en https://vercel.com/new -> Upload Project
2) En Settings -> Environment Variables:
   TRN_API_KEY = TU_API_KEY_REAL (sin comillas ni espacios)
3) Redeploy

Probar:
- https://TU.vercel.app/api/hello
- https://TU.vercel.app/api/envcheck
- https://TU.vercel.app/api/bf6?platform=psn&player=VladStrigoi
