(function () {
  const ENDPOINT =
    "https://script.google.com/macros/s/AKfycbyho7o1XyMBY0mq0_4lsXYvJwCiSbJJd7zejXEjbN_KK7wK9pUc9LRhoLLiL3Yn4toK/exec";

  async function logVisit() {
    // 같은 탭에서 새로고침 시 중복 기록을 막으려면 아래 주석 해제
    // if (sessionStorage.getItem("visit_logged")) return;

    try {
      let ip = "Unknown";
      let location = "Unknown";
      let lat = "Unknown";
      let lng = "Unknown";
      let isp = "Unknown";

      // 1. IP 및 대략적인 위치 정보(위도·경도 포함) 조회
      try {
        const res = await fetch("https://ipwho.is/");
        const info = await res.json();
        if (info && info.success) {
          ip = info.ip || "Unknown";
          location = [info.country, info.region, info.city].filter(Boolean).join(" ") || "Unknown";
          lat = info.latitude ?? "Unknown";
          lng = info.longitude ?? "Unknown";
          isp = info.connection && info.connection.isp ? info.connection.isp : "Unknown";
        }
      } catch (_) {
        // 광고 차단기 등으로 조회가 막혀도 접속 로그는 남도록 무시
      }

      // 2. Google Apps Script로 전송
      await fetch(ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          ip,
          location,
          lat,
          lng,
          isp,
          path: window.location.pathname + window.location.hash,
          userAgent: navigator.userAgent,
          referrer: document.referrer || "Direct",
        }),
      });

      // sessionStorage.setItem("visit_logged", "1");
    } catch (e) {
      console.warn("Access log skipped:", e);
    }
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", logVisit);
  } else {
    logVisit();
  }
})();