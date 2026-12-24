# PlantCareNet on Vercel

The Vite site runs the saved CNN in the browser using TensorFlow.js. Install with `npm ci` and start locally with `npm run dev`. Build with `npm run build`.

Upload a leaf, let the model identify the crop automatically, to get automatic AI guidance, with reference advice as a fallback. The focus map uses Grad-CAM on the last convolution activation. The research dashboard displays saved notebook evaluation charts. These charts are not recalculated for uploads.

LLM Mode requires `NVIDIA_API_KEY` in Vercel Environment Variables. Optionally set `NVIDIA_MODEL`. Only the predicted label, score and optional notes are sent to NVIDIA when requesting advice. Standard Advice requires no key.

The model weights were exported from the project's Keras model. A local comparison with TensorFlow 2.16.2 on four synthetic inputs produced the same top classes with maximum absolute score differences up to 0.00000114. This checks numerical agreement for those inputs and does not establish field accuracy. Image resizing in the browser may differ from OpenCV preprocessing.
