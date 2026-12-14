const SUPABASE_URL = "https://izgqukreseukzilaumyh.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZKM3H_p-mYWpO9wg2FnF8A_lNMs2bjE";

const BUCKET_NAME = "Birthday photo";
const PHOTO_1_FILE = "IMG_20260902_160902_719.jpg";
const PHOTO_2_FILE =  "Messenger_creation_F888521D-365D-43BB-B590-037A6567F1F3.jpeg";

const page = document.getElementById("birthday-page");
const initialPageHTML = page.innerHTML;

const sb = (
  window.supabase &&
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_KEY &&
  !SUPABASE_KEY.includes("PASTE_")
)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function getPrivatePhotoUrl(file) {
  if (!sb || !file || file.includes("EXACT_PHOTO_")) return "";
  


  const { data, error } = await sb.storage
    .from(BUCKET_NAME)
    .createSignedUrl(file, 3600);

  if (error || !data || !data.signedUrl) return "";
  return data.signedUrl;
}

function bindCake() {
  const cake = document.getElementById("cake");
  if (!cake) return;

  cake.onclick = async function () {
    const savedMsg = localStorage.getItem("birthdayMessage") || "";
    const [p1, p2] = await Promise.all([
      getPrivatePhotoUrl(PHOTO_1_FILE),
      getPrivatePhotoUrl(PHOTO_2_FILE)
    ]);

    page.innerHTML = `
      <h1>Surprise! ♡</h1>
      <p>Happy Birthday, My Love!</p>

      <div class="photos">
        <div class="polaroid">
          <div class="photo-placeholder">
            <img src="${p1 || "photo1.jpg"}" alt="Our first photo">
          </div>
          <p>Our memory</p>
        </div>

        <div class="polaroid">
          <div class="photo-placeholder">
            <img src="${p2 || "photo2.jpg"}" alt="Our second photo">
          </div>
          <p>My favorite person</p>
        </div>
      </div>

      <div class="letter">
        <h2>To My Love ♡</h2>
        <textarea id="message-input"
          placeholder="Write your long birthday message here..."
          style="min-height:280px;line-height:1.85;padding:18px;white-space:pre-wrap;">${esc(savedMsg)}</textarea>
        <button id="save-message" type="button">Save Message</button>
        <div id="saved-message"
          style="margin-top:20px;padding:18px;border-radius:14px;background:#fff5f8;border:1px solid #f7c6da;color:#7a2949;text-align:left;line-height:1.85;white-space:pre-line;word-break:break-word;${savedMsg ? "" : "display:none;"}"></div>
      </div>
    `;

    const display = document.getElementById("saved-message");
    display.textContent = savedMsg;

    document.getElementById("save-message").onclick = function () {
      const msg = document.getElementById("message-input").value;
      localStorage.setItem("birthdayMessage", msg);
      display.textContent = msg;
      display.style.display = msg.trim() ? "block" : "none";
      alert("Message saved!");
    };
  };
}

bindCake();
