// ================= 테마별 문자 템플릿 정의 =================
const THEME_TEMPLATES = {
    // 1. My Private Heaven
    'my private heaven': (name, month, day, time) => `Thank you for coming!\r\n[My Private Heaven]\r\n\r\n프랭크의 골동품가게 예약 확정 안내 문자입니다.\r\n***[https://thefrank.co.kr/layout/res/home.php?go=play] <- 접속링크  꼭 일행 모두가 읽고 오셔야 합니다. 꼭 필수 ***********\r\n\r\n성명 : ${name} 님\r\n일시 : ${month}월 ${day}일 ${time}\r\n테마 : My Private Heaven\r\n\r\n1. 늦으실 경우 테마 이용시간이 차감될 수 있습니다. (테마 이용시간보다 10분 늦으실 경우, 플레이가 불가하며, 이로인한 환불은 불가합니다.)\r\n* 매장컨셉상, 10분보다 일찍 오실 경우에, 매장 밖에서 대기하셔야 합니다 *\r\n\r\n2. 매장 내 취식이 불가합니다. (간단한 커피, 음료 포함) 다 드시고 와주시면 \r\n감사하겠습니다.\r\n \r\n3. 인원수가 추가 될 경우, 대기실에 키오스크를 이용하여 추가결제 하시길 바랍니다. \r\n\r\n- 편의시설 안내 \r\n 저희 지점은 주차가 어렵습니다. 주변 공영주차장을 이용해 주시면 감사하겠습니다.\r\n  매장내에 식수 및 핸드폰 충전기가 제공되지 않습니다. 충분한 수분섭취후 방문 부탁드립니다. \r\n\r\n- 환불 규정 안내\r\n 예약 취소 시 예약금 환불은 받으신 예약번호로 홈페이지를 통해 요청해주시면 됩니다.\r\n(단, 예약 당일, 테마시작 24시간 이내 취소 및 예약시간 변경은 예약금 환불이 불가능합니다.)\r\n음주상태에서 플레이가 불가능합니다. 이로인한 환불또한 불가합니다.`,

    // 2. Brooklyn My Love
    'brooklyn my love': (name, month, day, time) => `Thank you for coming!\r\n[Brooklyn My Love]\r\n\r\n프랭크의 골동품가게 예약 확정 안내 문자입니다.\r\n***[https://thefrank.co.kr/layout/res/home.php?go=play] <- 접속링크  꼭 일행 모두가 읽고 오셔야 합니다. 꼭 필수 ***********\r\n\r\n성명 : ${name} 님\r\n일시 : ${month}월 ${day}일 ${time}\r\n테마 : Brooklyn My Love\r\n\r\n1. 늦으실 경우 테마 이용시간이 차감될 수 있습니다. (테마 이용시간보다 10분 늦으실 경우, 플레이가 불가하며, 이로인한 환불은 불가합니다.)\r\n* 매장컨셉상, 10분보다 일찍 오실 경우에, 매장 밖에서 대기하셔야 합니다 *\r\n\r\n2. 매장 내 취식이 불가합니다. (간단한 커피, 음료 포함) 다 드시고 와주시면 \r\n감사하겠습니다.\r\n \r\n3. 인원수가 추가 될 경우, 대기실에 키오스크를 이용하여 추가결제 하시길 바랍니다. \r\n\r\n- 편의시설 안내 \r\n 저희 지점은 주차가 어렵습니다. 주변 공영주차장을 이용해 주시면 감사하겠습니다.\r\n 매장내에 식수 및 핸드폰 충전기가 제공되지 않습니다. 충분한 수분섭취후 방문 부탁드립니다. \r\n\r\n- 환불 규정 안내\r\n 예약 취소 시 예약금 환불은 받으신 예약번호로 홈페이지를 통해 요청해주시면 됩니다.\r\n(단, 예약 당일, 테마시작 24시간 이내 취소 및 예약시간 변경은 예약금 환불이 불가능합니다.)\r\n음주상태에서 플레이가 불가능합니다. 이로인한 환불또한 불가합니다.`,

    // 3. Plan to save my dear
    'plan to save my dear': (name, month, day, time) => `Thank you for coming! \r\n[Plan to save my dear]\r\n\r\n프랭크의 골동품가게 예약 확정 안내 문자입니다.\r\n[https://thefrank.co.kr/layout/res/home.php?go=play] <- 접속링크  꼭 일행 모두가 읽고 오셔야 합니다. \r\n\r\n성명 : ${name} 님\r\n일시 : ${month}월 ${day}일 ${time}\r\n테마 : plan to save my dear\r\n[ https://youtu.be/5tDrIq9YVKY?si=2be6UW8HpzEIesqR ] <-를 보고오시면 더더욱 재밌게 즐기실 수 있어요! \r\n\r\n1. 늦으실 경우 테마 이용시간이 차감될 수 있습니다. (테마 이용시간보다 10분 늦으실 경우, 플레이가 불가하며, 이로인한 환불은 불가합니다.)\r\n* 매장컨셉상, 10분보다 일찍 오실 경우에, 매장 밖에서 대기하셔야 합니다 *\r\n\r\n2. 매장내 취식이 불가합니다. (간단한 커피,음료포함) 다 드시고 와주시면 \r\n감사하겠습니다.\r\n \r\n3. 인원수가 추가될경우, 게임이 끝난후 결제 도와드리고 있습니다.\r\n\r\n- 편의시설 안내 \r\n 저희 지점은 주차가 어렵습니다. 주변 공영주차장을 이용해 주시면 감사하겠습니다.\r\n 매장내에 식수 및 핸드폰 충전기가 제공되지 않습니다. 충분한 수분섭취후 방문 부탁드립니다. \r\n\r\n- 환불 규정 안내\r\n 예약 취소 시 예약금 환불은 받으신 예약번호로 홈페이지를 통해 요청해주시면 됩니다.\r\n(단, 예약 당일, 테마시작 24시간 이내 취소 및 예약시간 변경은 예약금 환불이 불가능합니다.)\r\n음주상태에서 플레이가 불가능합니다. 이로인한 환불또한 불가합니다.`
};

// ================= 공통 유틸 =================
function normalizeKey(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.innerText = message;
    toast.classList.add('show');
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2400);
}

function parseNumber(val) {
    if (!val || val.trim() === '-' || val.trim() === '') return 0;
    const clean = val.replace(/[^0-9-]/g, '');
    return parseInt(clean, 10) || 0;
}

function formatWon(num) {
    return `${num.toLocaleString('ko-KR')}원`;
}

let currentPreparedMessage = null;

// ================= 예약 데이터 파싱 & 검증 =================
function processReservationData(rawText) {
    if (!rawText || !rawText.trim()) {
        return { error: '⚠️ 붙여넣은 데이터가 비어 있습니다.' };
    }

    const data = rawText.trim().split(/\s{2,}|\t/);
    if (data.length < 9) {
        return { 
            error: `⚠️ [예약 데이터 누락]\n데이터 항목이 부족합니다 (현재 ${data.length}개 / 최소 9개 필요).\n예약자 한 행 전체를 정상적으로 복사했는지 확인해주세요.` 
        };
    }

    const rawTheme = (data[3] || '').trim();
    const dateStr  = (data[4] || '').trim();
    const time     = (data[5] || '').trim();
    const name     = (data[7] || '').trim();
    const phone    = (data[8] || '').trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return { error: `⚠️ [예약 날짜 오류]\n날짜 형식(YYYY-MM-DD)이 올바르지 않습니다: "${dateStr}"` };
    }
    if (!/^\d{1,2}:\d{2}$/.test(time)) {
        return { error: `⚠️ [예약 시간 오류]\n시간 형식(HH:MM)이 올바르지 않습니다: "${time}"` };
    }
    if (!/^01[016789]-?\d{3,4}-?\d{4}$/.test(phone)) {
        return { error: `⚠️ [휴대폰 번호 오류]\n전화번호 형식이 올바르지 않습니다: "${phone}"` };
    }
    if (!name) {
        return { error: '⚠️ [예약자명 누락]\n예약자 이름 데이터가 없습니다.' };
    }

    const dateParts = dateStr.split('-');
    const month = dateParts[1].replace(/^0+/, '');
    const day = dateParts[2].replace(/^0+/, '');

    const targetKey = normalizeKey(rawTheme);
    let matchedFormatter = null;

    for (const [key, formatter] of Object.entries(THEME_TEMPLATES)) {
        if (normalizeKey(key) === targetKey) {
            matchedFormatter = formatter;
            break;
        }
    }

    if (!matchedFormatter) {
        matchedFormatter = Object.values(THEME_TEMPLATES)[0];
    }

    return {
        formattedText: matchedFormatter(name, month, day, time),
        name: name,
        phone: phone
    };
}

// ================= 정산 데이터 파싱 & 검증 =================
function processSettlementData(rawText) {
    if (!rawText || !rawText.trim()) {
        return { error: '⚠️ 붙여넣은 데이터가 비어 있습니다.' };
    }

    const data = rawText.trim().split(/\s{2,}|\t/);
    if (data.length < 7) {
        return { error: `⚠️ [정산 데이터 누락]\n데이터 열 수가 부족합니다 (현재 ${data.length}개 / 최소 7개 필요).\n정산 행 전체를 드래그했는지 확인해주세요.` };
    }

    const themeVal   = parseNumber(data[0]);
    const goodsVal   = parseNumber(data[1]);
    const totalVal   = parseNumber(data[3]);
    const cardVal    = parseNumber(data[4]);
    const accountVal = parseNumber(data[5]);
    const depositVal = parseNumber(data[6]);
    const receivedVal = data[7] ? parseNumber(data[7]) : null;

    const expectedSalesSum = themeVal + goodsVal;
    if (expectedSalesSum !== totalVal) {
        return {
            error: `⚠️ [매출 합계 오류]\n테마(${themeVal.toLocaleString()}원) + 굿즈(${goodsVal.toLocaleString()}원) = ${expectedSalesSum.toLocaleString()}원\n총 금액(${totalVal.toLocaleString()}원)과 일치하지 않습니다.`
        };
    }

    const paymentSum = cardVal + accountVal + depositVal;
    if (paymentSum !== totalVal) {
        const diff = paymentSum - totalVal;
        return {
            error: `⚠️ [결제 수단 불일치]\n결제 합계(${paymentSum.toLocaleString()}원) ≠ 총 금액(${totalVal.toLocaleString()}원)\n차액: ${diff > 0 ? '+' : ''}${diff.toLocaleString()}원`
        };
    }

    if (receivedVal !== null && paymentSum !== receivedVal) {
        return {
            error: `⚠️ [실수령액 불일치]\n결제 수단 합계(${paymentSum.toLocaleString()}원) ≠ 받은 금액(${receivedVal.toLocaleString()}원)`
        };
    }

    const today = new Date();
    const month = today.getMonth() + 1;
    const date = today.getDate();

    const formattedReport = `${month}/${date} 프랭크의 골동품가게 정산보고\r\n* 총 매 출 : ${formatWon(totalVal)}\r\n└ 테마매출 : ${formatWon(themeVal)}\r\n└ 굿즈매출 : ${formatWon(goodsVal)}\r\n\r\n* 상세내역\r\n - 카드결제 : ${formatWon(cardVal)}\r\n - 계좌결제 : ${formatWon(accountVal)}\r\n - 예약금 : ${formatWon(depositVal)}`;

    return {
        formattedText: formattedReport,
        totalSales: formatWon(totalVal)
    };
}

function generateBookmarkletScript(workerName, depositMMDD) {
    const safeWorker = (workerName || '프랭크').replace(/'/g, '');
    const safeDate = (depositMMDD || '').replace(/[^0-9]/g, '');

    return 'javascript:(function(){' +
        'try {' +
            'var $ = window.jQuery;' +
            'var $table = $ ? $("table.list") : null;' +

            'if (!$table || !$table.length) {' +
                'alert("예약 목록 화면(home.php?go=rev.list)에서 실행해주세요.");' +
                'return;' +
            '}' +

            'if ($table.find("th.auto-quick-col").length === 0) {' +
                '$table.find("tr:first").append(' +
                    '"<th class=\\"auto-quick-col\\" style=\\"background:#2b2e38;color:#e5a93c;text-align:center;width:145px;\\">스피드 관리</th>"' +
                ');' +
            '}' +

            '/* 전역 Queue 관리 (순차 보장) */' +
            'if (!window.__frankConfirmQueue) window.__frankConfirmQueue = [];' +
            'if (typeof window.__frankConfirmRunning === "undefined") window.__frankConfirmRunning = false;' +

            'var runQueue = function(){' +
                'if (window.__frankConfirmRunning) return;' +
                'if (!window.__frankConfirmQueue.length) {' +
                    'window.__frankConfirmRunning = false;' +
                    'return;' +
                '}' +
                'window.__frankConfirmRunning = true;' +

                'var next = function(){' +
                    'window.__frankConfirmRunning = false;' +
                    'if (window.__frankConfirmQueue.length > 0) {' +
                        'setTimeout(runQueue, 300);' +
                    '}' +
                '};' +

                'var job = window.__frankConfirmQueue.shift();' +
                'try {' +
                    'job(next);' +
                '} catch(err) {' +
                    'console.error("Queue 오류:", err);' +
                    'next();' +
                '}' +
            '};' +

            'var copyToClipboard = function(txt){' +
                'try {' +
                    'var ta = document.createElement("textarea");' +
                    'ta.value = txt;' +
                    'document.body.appendChild(ta);' +
                    'ta.select();' +
                    'document.execCommand("copy");' +
                    'document.body.removeChild(ta);' +
                '} catch(copyErr){}' +
            '};' +

            '$table.find("tr").each(function(idx){' +
                'if (idx === 0) return;' +
                'var $row = $(this);' +
                'if ($row.find(".quick-tool-wrap").length > 0) return;' +

                'var theme = $.trim($row.find("td").eq(3).text());' +
                'var dateStr = $.trim($row.find("td").eq(4).text());' +
                'var time = $.trim($row.find("td").eq(5).text());' +
                'var name = $.trim($row.find("td").eq(7).text());' +
                'var phone = $.trim($row.find("td").eq(8).text());' +

                'var $statusCell = $row.find("td").eq(9);' +
                'var rowPrice = $.trim($row.find("td").eq(10).text());' +
                'var $revPriceCell = $row.find("td").eq(11);' +
                'var $remainPriceCell = $row.find("td").eq(15);' +
                'var $memoCell = $row.find("td").eq(17);' +

                'var isCancelMode = false;' +

                'var getRevCode = function(){' +
                    'var currentNameLink = $row.find("td").eq(7).find("a").attr("href") || "";' +
                    'var match = currentNameLink.match(/fun_rev_update\\([\'"]([^\'"]+)[\'"]\\)/);' +
                    'if (match) return match[1];' +
                    'var codeParts = currentNameLink.split("\'");' +
                    'return codeParts.length >= 2 ? codeParts[1] : "";' +
                '};' +

                'var buildCancelMsg = function(){' +
                    'var p = dateStr.split("-");' +
                    'var yy = p[0] ? p[0].slice(-2) : "26";' +
                    'var mm = p[1] ? ("0" + p[1]).slice(-2) : "00";' +
                    'var dd = p[2] ? ("0" + p[2]).slice(-2) : "00";' +
                    'return "■미입금예약취소안내■\\r\\n" +' +
                        '"프랭크의 골동품가게 \\r\\n" +' +
                        'yy + "/" + mm + "/" + dd + "  " + time + "\\r\\n" +' +
                        '"테마명 : " + theme + "\\r\\n" +' +
                        '"예약시 고지된, 예치금 미입금으로\\r\\n" +' +
                        '"예약이 자동 취소 되었습니다.\\r\\n" +' +
                        '"불편하시더라도 재예약 부탁드립니다.";' +
                '};' +

                'var $wrap = $(\'<div class="quick-tool-wrap" style="display:flex;justify-content:center;gap:4px;"></div>\');' +
                'var $btnConfirm = $(\'<button type="button" class="btn btn-minier btn-success" style="font-weight:bold;padding:2px 6px;" title="클릭: 확정 / 2초 길게 누르기: 미입금 취소">✔ 확정</button>\');' +
                'var $btnMsg = $(\'<button type="button" class="btn btn-minier btn-warning" style="font-weight:bold;padding:2px 6px;">✉ 문자</button>\');' +

                'var resetConfirmBtn = function(){' +
                    '$btnConfirm.removeClass("btn-danger").addClass("btn-success")' +
                        '.attr("style", "font-weight:bold;padding:2px 6px;")' +
                        '.prop("disabled", false).text("✔ 확정");' +
                '};' +

                '/* ================= 2초 꾹 누르기: 미입금 취소 실행 ================= */' +
                'var executeCancel = function(){' +
                    'var targetRevCode = getRevCode();' +
                    'if (!targetRevCode) {' +
                        'alert("예약 코드를 찾을 수 없습니다.");' +
                        'resetConfirmBtn();' +
                        'return;' +
                    '}' +
                    'if ($btnConfirm.prop("disabled")) return;' +

                    'var worker = "' + safeWorker + '";' +
                    'var cancelMemo = "미입금취소 " + worker;' +
                    'var cancelMsg = buildCancelMsg();' +

                    '/* 사용자 제스처가 살아있는 시점에 취소 문자 우선 복사 */' +
                    'copyToClipboard(cancelMsg);' +

                    '$btnConfirm.removeClass("btn-success").addClass("btn-danger")' +
                        '.attr("style", "font-weight:bold;padding:2px 6px;background-color:#c9302c !important;border-color:#ac2925 !important;color:#ffffff !important;")' +
                        '.prop("disabled", true).text("취소 중..");' +

                    'window.__frankConfirmQueue.push(function(nextJob){' +
                        '$btnConfirm.text("취소중..");' +

                        'fetch("rev.update.php?code=" + encodeURIComponent(targetRevCode) + "&_ts=" + Date.now() + "_" + Math.random(), {' +
                            'credentials: "include",' +
                            'cache: "no-store"' +
                        '})' +
                        '.then(function(res){' +
                            'if (!res.ok) throw new Error("팝업 정보 로드 실패");' +
                            'return res.text();' +
                        '})' +
                        '.then(function(htmlText){' +
                            'var parser = new DOMParser();' +
                            'var doc = parser.parseFromString(htmlText, "text/html");' +
                            'var form = doc.register || doc.forms["register"] || doc.querySelector("form[action*=\'rev.act.php\']");' +

                            'if (!form) throw new Error("수정 폼을 파싱할 수 없습니다.");' +

                            '/* 진행사항 라디오 중 "취소"의 실제 value 자동 탐색 */' +
                            'var gubunRadios = form.querySelectorAll("input[name=\'gubun\']");' +
                            'var cancelGubunVal = "";' +
                            'for (var ri = 0; ri < gubunRadios.length; ri++) {' +
                                'var r = gubunRadios[ri];' +
                                'var labelText = "";' +
                                'if (r.id) {' +
                                    'var lbl = doc.querySelector("label[for=\'" + r.id + "\']");' +
                                    'if (lbl) labelText += lbl.textContent;' +
                                '}' +
                                'if (r.parentElement && r.parentElement.tagName === "LABEL") {' +
                                    'labelText += r.parentElement.textContent;' +
                                '}' +
                                'var ns = r.nextSibling;' +
                                'while (ns && ns.nodeType === 3 && !$.trim(ns.textContent || "")) { ns = ns.nextSibling; }' +
                                'if (ns && ns.tagName !== "INPUT") { labelText += (ns.textContent || ""); }' +
                                'if (labelText.indexOf("취소") !== -1) {' +
                                    'cancelGubunVal = r.value;' +
                                    'break;' +
                                '}' +
                            '}' +
                            'if (!cancelGubunVal && gubunRadios.length >= 4) {' +
                                'cancelGubunVal = gubunRadios[3].value;' +
                            '}' +
                            'if (!cancelGubunVal) throw new Error("취소 상태(gubun) 파라미터를 찾을 수 없습니다.");' +

                            'var params = new URLSearchParams();' +
                            'var inputs = form.querySelectorAll("input, select, textarea");' +
                            'inputs.forEach(function(el){' +
                                'if (!el.name) return;' +
                                'if (el.type === "radio" || el.type === "checkbox") {' +
                                    'if (el.checked) params.append(el.name, el.value);' +
                                '} else {' +
                                    'params.append(el.name, el.value);' +
                                '}' +
                            '});' +

                            'var targetPrice = rowPrice.replace(/[^0-9]/g, "") || "56000";' +
                            'var priceInput = form.querySelector("input[name=\'price\']");' +
                            'if (priceInput && priceInput.value) {' +
                                'targetPrice = priceInput.value.replace(/[^0-9]/g, "") || targetPrice;' +
                            '}' +
                            'var dcInput = form.querySelector("input[name=\'dc_price\']");' +
                            'var cleanDc = (dcInput && dcInput.value) ? (dcInput.value.replace(/[^0-9]/g, "") || "0") : "0";' +

                            'params.set("gubun", cancelGubunVal);' +
                            'params.set("pay_price", "0");' +
                            'params.set("price", String(Number(targetPrice)));' +
                            'params.set("dc_price", cleanDc);' +
                            'params.set("admin_memo", cancelMemo);' +
                            'params.set("act", "update");' +
                            'params.set("code", targetRevCode);' +

                            'return fetch("rev.act.php", {' +
                                'method: "POST",' +
                                'headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },' +
                                'body: params.toString(),' +
                                'credentials: "include",' +
                                'cache: "no-store"' +
                            '});' +
                        '})' +
                        '.then(function(res){' +
                            'if (!res.ok) throw new Error("저장 서버 응답 오류");' +
                            'return res.text();' +
                        '})' +
                        '.then(function(responseText){' +
                            'var alertMatch = responseText.match(/alert\\(([\'"])(.*?)\\1\\)/);' +
                            'if (alertMatch && alertMatch[2]) {' +
                                'var serverMsg = alertMatch[2].trim();' +
                                'if (serverMsg.indexOf("수정되었습니다") === -1 && serverMsg.indexOf("취소되었습니다") === -1) {' +
                                    'throw new Error("서버 거절: " + serverMsg);' +
                                '}' +
                            '}' +

                            'var cleanRes = (responseText || "").replace(/\\s+/g, "");' +
                            'if (cleanRes.indexOf("수정에러") !== -1 || cleanRes.indexOf("수정오류") !== -1 || cleanRes.indexOf("실패") !== -1) {' +
                                'throw new Error("서버에서 취소 처리 실패 응답을 반환했습니다.");' +
                            '}' +

                            '/* 취소 완료 UI 갱신 (가독성 있는 붉은색 계열) */' +
                            'isCancelMode = true;' +
                            '$statusCell.html("<font color=\\"#c9302c\\"><b>취소</b></font>");' +
                            '$revPriceCell.text("0");' +
                            '$remainPriceCell.text(rowPrice);' +
                            '$memoCell.attr("title", cancelMemo).text("미입금취소 ..");' +

                            '$btnConfirm.removeClass("btn-success").addClass("btn-danger")' +
                                '.attr("style", "font-weight:bold;padding:2px 6px;background-color:#b52b27 !important;border-color:#9e2420 !important;color:#ffffff !important;opacity:0.9;")' +
                                '.text("✕ 취소됨").prop("disabled", true);' +

                            '$btnMsg.removeClass("btn-warning").addClass("btn-danger")' +
                                '.attr("style", "font-weight:bold;padding:2px 6px;background-color:#e05a54 !important;border-color:#c9302c !important;color:#ffffff !important;")' +
                                '.text("✉ 취소문자");' +

                            'copyToClipboard(cancelMsg);' +
                            'alert("["+name+"님 ("+theme+")] 미입금 취소 완료, 취소 문자가 복사되었습니다.\\n번호: "+phone);' +
                            'nextJob();' +
                        '})' +
                        '.catch(function(err){' +
                            'alert("취소 실패 : " + err.message);' +
                            'resetConfirmBtn();' +
                            'nextJob();' +
                        '});' +
                    '});' +

                    'runQueue();' +
                '};' +

                '/* ================= 롱프레스(2초) vs 일반 클릭 판별 ================= */' +
                'var pressTimer = null;' +
                'var holdUiTimer = null;' +
                'var pressStartTime = 0;' +
                'var longPressTriggered = false;' +

                '$btnConfirm.on("mousedown", function(e){' +
                    'if (e.which !== 1 || $btnConfirm.prop("disabled")) return;' +
                    'pressStartTime = Date.now();' +
                    'longPressTriggered = false;' +
                    'clearTimeout(holdUiTimer);' +
                    'clearTimeout(pressTimer);' +

                    'holdUiTimer = setTimeout(function(){' +
                        'if ($btnConfirm.prop("disabled")) return;' +
                        '$btnConfirm.removeClass("btn-success").addClass("btn-danger")' +
                            '.attr("style", "font-weight:bold;padding:2px 6px;background-color:#d9534f !important;border-color:#c9302c !important;color:#ffffff !important;")' +
                            '.text("취소 유지..");' +
                    '}, 350);' +

                    'pressTimer = setTimeout(function(){' +
                        'longPressTriggered = true;' +
                        'executeCancel();' +
                    '}, 2000);' +
                '});' +

                '$btnConfirm.on("mouseup mouseleave", function(){' +
                    'clearTimeout(holdUiTimer);' +
                    'clearTimeout(pressTimer);' +
                    'if (!longPressTriggered && !$btnConfirm.prop("disabled")) {' +
                        'resetConfirmBtn();' +
                    '}' +
                '});' +

                '$btnConfirm.on("click", function(e){' +
                    'e.preventDefault();' +
                    'e.stopPropagation();' +

                    'if (longPressTriggered) {' +
                        'longPressTriggered = false;' +
                        'return;' +
                    '}' +
                    '/* 0.45초~2초 미만 꾹 눌렀다 뗀 경우 실수 확정 방지 */' +
                    'if (pressStartTime && (Date.now() - pressStartTime >= 450)) {' +
                        'pressStartTime = 0;' +
                        'return;' +
                    '}' +
                    'pressStartTime = 0;' +

                    '/* 1. 확정 클릭 즉시 손님 전화번호 클립보드 복사 */' +
                    'copyToClipboard(phone);' +

                    'var targetRevCode = getRevCode();' +
                    'if (!targetRevCode) {' +
                        'alert("예약 코드를 찾을 수 없습니다.");' +
                        'return;' +
                    '}' +
                    'if ($btnConfirm.prop("disabled")) return;' +

                    'var worker = "' + safeWorker + '";' +
                    'var todayStr = "' + safeDate + '";' +
                    'if (!todayStr) {' +
                        'var now = new Date();' +
                        'todayStr = ("0"+(now.getMonth()+1)).slice(-2)+("0"+now.getDate()).slice(-2);' +
                    '}' +
                    'var autoMemo = name + " " + todayStr + "\\n예약확정 " + worker;' +

                    '$btnConfirm.prop("disabled", true).text("대기중..");' +

                    'window.__frankConfirmQueue.push(function(nextJob){' +
                        '$btnConfirm.text("저장중..");' +

                        '/* 1단계: 팝업 HTML 로드 */' +
                        'fetch("rev.update.php?code=" + encodeURIComponent(targetRevCode) + "&_ts=" + Date.now() + "_" + Math.random(), {' +
                            'credentials: "include",' +
                            'cache: "no-store"' +
                        '})' +
                        '.then(function(res){' +
                            'if (!res.ok) throw new Error("팝업 정보 로드 실패");' +
                            'return res.text();' +
                        '})' +
                        '.then(function(htmlText){' +
                            'var parser = new DOMParser();' +
                            'var doc = parser.parseFromString(htmlText, "text/html");' +
                            'var form = doc.register || doc.forms["register"] || doc.querySelector("form[action*=\'rev.act.php\']");' +

                            'if (!form) throw new Error("수정 폼을 파싱할 수 없습니다.");' +

                            '/* 2단계: URLSearchParams를 사용하여 표준 urlencoded 포맷 구성 */' +
                            'var params = new URLSearchParams();' +
                            'var inputs = form.querySelectorAll("input, select, textarea");' +

                            'inputs.forEach(function(el){' +
                                'if (!el.name) return;' +
                                'if (el.type === "radio" || el.type === "checkbox") {' +
                                    'if (el.checked) params.append(el.name, el.value);' +
                                '} else {' +
                                    'params.append(el.name, el.value);' +
                                '}' +
                            '});' +

                            '/* 3단계: 정확한 확정 데이터 덮어쓰기 */' +
                            'var targetPrice = rowPrice.replace(/[^0-9]/g, "") || "56000";' +
                            'var priceInput = form.querySelector("input[name=\'price\']");' +
                            'if (priceInput && priceInput.value) {' +
                                'targetPrice = priceInput.value.replace(/[^0-9]/g, "") || targetPrice;' +
                            '}' +

                            'params.set("gubun", "B");' +
                            'params.set("pay_price", String(Number(targetPrice)));' +
                            'params.set("price", String(Number(targetPrice)));' +
                            'params.set("dc_price", "0");' +
                            'params.set("admin_memo", autoMemo);' +
                            'params.set("act", "update");' +
                            'params.set("code", targetRevCode);' +

                            '/* 4단계: rev.act.php로 urlencoded 전송 */' +
                            'return fetch("rev.act.php", {' +
                                'method: "POST",' +
                                'headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },' +
                                'body: params.toString(),' +
                                'credentials: "include",' +
                                'cache: "no-store"' +
                            '});' +
                        '})' +
                        '.then(function(res){' +
                            'if (!res.ok) throw new Error("저장 서버 응답 오류");' +
                            'return res.text();' +
                        '})' +
                        '.then(function(responseText){' +
                            'var alertMatch = responseText.match(/alert\\(([\'"])(.*?)\\1\\)/);' +
                            'if (alertMatch && alertMatch[2]) {' +
                                'var serverMsg = alertMatch[2].trim();' +
                                'if (serverMsg.indexOf("수정되었습니다") === -1) {' +
                                    'throw new Error("서버 거절: " + serverMsg);' +
                                '}' +
                            '}' +

                            'var cleanRes = (responseText || "").replace(/\\s+/g, "");' +
                            'if (cleanRes.indexOf("수정에러") !== -1 || cleanRes.indexOf("수정오류") !== -1 || cleanRes.indexOf("실패") !== -1) {' +
                                'throw new Error("서버에서 수정 실패 응답을 반환했습니다.");' +
                            '}' +

                            '$statusCell.html("<font color=\\"#009900\\">예약금</font>");' +
                            '$revPriceCell.text(rowPrice);' +
                            '$remainPriceCell.text("0");' +
                            '$memoCell.attr("title", autoMemo).text(name + " ..");' +

                            '$btnConfirm.removeClass("btn-success").addClass("btn-default").text("확정됨").prop("disabled", true);' +
                            'nextJob();' +
                        '})' +
                        '.catch(function(err){' +
                            'alert("확정 실패 : " + err.message);' +
                            'resetConfirmBtn();' +
                            'nextJob();' +
                        '});' +
                    '});' +

                    'runQueue();' +
                '});' +

                '/* ================= 문자 버튼 ================= */' +
                '$btnMsg.on("click", function(e){' +
                    'e.preventDefault();' +
                    'e.stopPropagation();' +

                    'if (isCancelMode) {' +
                        'copyToClipboard(buildCancelMsg());' +
                        'alert("["+name+"님 ("+theme+")] 미입금 취소 문자가 복사되었습니다.\\n번호: "+phone);' +
                        'return;' +
                    '}' +

                    'var p = dateStr.split("-");' +
                    'var m = p[1] ? p[1].replace(/^0+/,"") : "";' +
                    'var d = p[2] ? p[2].replace(/^0+/,"") : "";' +
                    'var cleanTheme = theme.toLowerCase().replace(/[^a-z0-9]/g, "");' +

                    'var msg = "";' +
                    'if (cleanTheme.indexOf("plan") !== -1) {' +
                        'msg = "Thank you for coming! \\r\\n[Plan to save my dear]\\r\\n\\r\\n프랭크의 골동품가게 예약 확정 안내 문자입니다.\\r\\n[https://thefrank.co.kr/layout/res/home.php?go=play] <- 접속링크  꼭 일행 모두가 읽고 오셔야 합니다. \\r\\n\\r\\n성명 : " + name + " 님\\r\\n일시 : " + m + "월 " + d + "일 " + time + "\\r\\n테마 : plan to save my dear\\r\\n[ https://youtu.be/5tDrIq9YVKY?si=2be6UW8HpzEIesqR ] <-를 보고오시면 더더욱 재밌게 즐기실 수 있어요! \\r\\n\\r\\n1. 늦으실 경우 테마 이용시간이 차감될 수 있습니다. (테마 이용시간보다 10분늦으실경우, 플레이가 불가하며, 이로인한 환불은 불가합니다.)\\r\\n* 매장컨셉상, 10분보다 일찍 오실 경우에, 매장 밖에서 대기하셔야 합니다 *\\r\\n\\r\\n2. 매장내 취식이 불가합니다. (간단한 커피,음료포함) 다 드시고 와주시면 감사하겠습니다.\\r\\n \\r\\n3. 인원수가 추가될경우, 게임이 끝난후 결제 도와드리고 있습니다.\\r\\n\\r\\n- 편의시설 안내 \\r\\n 저희 지점은 주차가 어렵습니다. 주변 공영주차장을 이용해 주시면 감사하겠습니다.\\r\\n 매장내에 식수 및 핸드폰 충전기가 제공되지 않습니다. 충분한 수분섭취후 방문 부탁드립니다. \\r\\n\\r\\n- 환불 규정 안내\\r\\n 예약 취소 시 예약금 환불은 받으신 예약번호로 홈페이지를 통해 요청해주시면 됩니다.\\r\\n(단, 예약 당일, 테마시작 24시간 이내 취소 및 예약시간 변경은 예약금 환불이 불가능합니다.)\\r\\n음주상태에서 플레이가 불가능합니다. 이로인한 환불또한 불가합니다.";' +
                    '} else if (cleanTheme.indexOf("private") !== -1 || cleanTheme.indexOf("heaven") !== -1) {' +
                        'msg = "Thank you for coming!\\r\\n[My Private Heaven]\\r\\n\\r\\n프랭크의 골동품가게 예약 확정 안내 문자입니다.\\r\\n***[https://thefrank.co.kr/layout/res/home.php?go=play] <- 접속링크  꼭 일행 모두가 읽고 오셔야 합니다. 꼭 필수 ***********\\r\\n\\r\\n성명 : " + name + " 님\\r\\n일시 : " + m + "월 " + d + "일 " + time + "\\r\\n테마 : My Private Heaven\\r\\n\\r\\n1. 늦으실 경우 테마 이용시간이 차감될 수 있습니다. (테마 이용시간보다 10분 늦으실 경우, 플레이가 불가하며, 이로인한 환불은 불가합니다.)\\r\\n* 매장컨셉상, 10분보다 일찍 오실 경우에, 매장 밖에서 대기하셔야 합니다 *\\r\\n\\r\\n2. 매장 내 취식이 불가합니다. (간단한 커피, 음료 포함) 다 드시고 와주시면 감사하겠습니다.\\r\\n \\r\\n3. 인원수가 추가 될 경우, 대기실에 키오스크를 이용하여 추가결제 하시길 바랍니다. \\r\\n\\r\\n- 편의시설 안내 \\r\\n 저희 지점은 주차가 어렵습니다. 주변 공영주차장을 이용해 주시면 감사하겠습니다.\\r\\n  매장내에 식수 및 핸드폰 충전기가 제공되지 않습니다. 충분한 수분섭취후 방문 부탁드립니다. \\r\\n\\r\\n- 환불 규정 안내\\r\\n 예약 취소 시 예약금 환불은 받으신 예약번호로 홈페이지를 통해 요청해주시면 됩니다.\\r\\n(단, 예약 당일, 테마시작 24시간 이내 취소 및 예약시간 변경은 예약금 환불이 불가능합니다.)\\r\\n음주상태에서 플레이가 불가능합니다. 이로인한 환불또한 불가합니다.";' +
                    '} else {' +
                        'msg = "Thank you for coming!\\r\\n[Brooklyn My Love]\\r\\n\\r\\n프랭크의 골동품가게 예약 확정 안내 문자입니다.\\r\\n***[https://thefrank.co.kr/layout/res/home.php?go=play] <- 접속링크  꼭 일행 모두가 읽고 오셔야 합니다. 꼭 필수 ***********\\r\\n\\r\\n성명 : " + name + " 님\\r\\n일시 : " + m + "월 " + d + "일 " + time + "\\r\\n테마 : Brooklyn My Love\\r\\n\\r\\n1. 늦으실 경우 테마 이용시간이 차감될 수 있습니다. (테마 이용시간보다 10분 늦으실 경우, 플레이가 불가하며, 이로인한 환불은 불가합니다.)\\r\\n* 매장컨셉상, 10분보다 일찍 오실 경우에, 매장 밖에서 대기하셔야 합니다 *\\r\\n\\r\\n2. 매장 내 취식이 불가합니다. (간단한 커피, 음료 포함) 다 드시고 와주시면 감사하겠습니다.\\r\\n \\r\\n3. 인원수가 추가 될 경우, 대기실에 키오스크를 이용하여 추가결제 하시길 바랍니다. \\r\\n\\r\\n- 편의시설 안내 \\r\\n 저희 지점은 주차가 어렵습니다. 주변 공영주차장을 이용해 주시면 감사하겠습니다.\\r\\n 매장내에 식수 및 핸드폰 충전기가 제공되지 않습니다. 충분한 수분섭취후 방문 부탁드립니다. \\r\\n\\r\\n- 환불 규정 안내\\r\\n 예약 취소 시 예약금 환불은 받으신 예약번호로 홈페이지를 통해 요청해주시면 됩니다.\\r\\n(단, 예약 당일, 테마시작 24시간 이내 취소 및 예약시간 변경은 예약금 환불이 불가능합니다.)\\r\\n음주상태에서 플레이가 불가능합니다. 이로인한 환불또한 불가합니다.";' +
                    '}' +

                    'copyToClipboard(msg);' +
                    'alert("✅ ["+name+"님 ("+theme+")] 문자가 복사되었습니다!\\n번호: "+phone);' +
                '});' +

                '$wrap.append($btnConfirm).append($btnMsg);' +
                '$row.append($("<td align=\\"center\\"></td>").append($wrap));' +
            '});' +

        '} catch(err) {' +
            'alert("오류: "+err.message);' +
        '}' +
    '})();';
}



// ================= 이벤트 리스너 & 컨트롤러 연동 =================
document.addEventListener('DOMContentLoaded', () => {
    const reservationInput = document.getElementById('reservationInput');
    const settlementInput = document.getElementById('settlementInput');
    const stepContainer = document.getElementById('stepContainer');
    const targetCustomer = document.getElementById('targetCustomer');
    const targetPhone = document.getElementById('targetPhone');
    const btnCopyMsg = document.getElementById('btnCopyMsg');
    const bookmarkletLink = document.getElementById('bookmarkletLink');
    const workerNameInput = document.getElementById('workerNameInput');
    const depositDateInput = document.getElementById('depositDateInput');

    // 캘린더 기본값을 '오늘 날짜'로 초기화 (YYYY-MM-DD)
    if (depositDateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        depositDateInput.value = `${yyyy}-${mm}-${dd}`;
    }

    // 북마크 링크 실시간 갱신 함수
    function updateBookmarkLink() {
        if (!bookmarkletLink) return;
        const worker = workerNameInput ? workerNameInput.value.trim() : '동건';
        let mmdd = '';
        if (depositDateInput && depositDateInput.value) {
            const parts = depositDateInput.value.split('-');
            if (parts.length === 3) mmdd = parts[1] + parts[2]; // 예: 0820
        }
        bookmarkletLink.setAttribute('href', generateBookmarkletScript(worker, mmdd));
    }

    // 초기 주입 및 변경 시 즉시 갱신
    updateBookmarkLink();
    if (workerNameInput) workerNameInput.addEventListener('input', updateBookmarkLink);
    if (depositDateInput) depositDateInput.addEventListener('change', updateBookmarkLink);

    function copyMessageBody() {
        if (!currentPreparedMessage) return;

        navigator.clipboard.writeText(currentPreparedMessage).then(() => {
            showToast('✅ 문자 본문이 복사되었습니다! (Ctrl+V로 붙여넣기)');
            stepContainer.classList.add('hidden');
            currentPreparedMessage = null;
            if (reservationInput) reservationInput.focus();
        });
    }

    // 1. 예약 데이터 붙여넣기 (기존 수동 도구)
    if (reservationInput) {
        reservationInput.addEventListener('paste', (e) => {
            const pastedText = (e.clipboardData || window.clipboardData).getData('text');
            const result = processReservationData(pastedText);

            if (result) {
                e.preventDefault();
                reservationInput.value = '';

                if (result.error) {
                    alert(result.error);
                    stepContainer.classList.add('hidden');
                    currentPreparedMessage = null;
                    return;
                }

                currentPreparedMessage = result.formattedText;

                navigator.clipboard.writeText(result.phone).then(() => {
                    targetCustomer.innerText = `${result.name} 님`;
                    targetPhone.innerText = `${result.phone} (번호 복사됨)`;
                    stepContainer.classList.remove('hidden');

                    showToast(`📞 [${result.name}님] 전화번호가 복사되었습니다!`);
                });
            }
        });
    }

    // 2. 버튼 클릭 시 본문 복사
    if (btnCopyMsg) {
        btnCopyMsg.addEventListener('click', copyMessageBody);
    }

    // 3. Space 키 입력 시 본문 복사
    document.addEventListener('keydown', (e) => {
        if (currentPreparedMessage && e.code === 'Space') {
            if (document.activeElement !== settlementInput && document.activeElement !== reservationInput) {
                e.preventDefault();
                copyMessageBody();
            }
        }
    });

    // 4. 정산 보고 붙여넣기
    if (settlementInput) {
        settlementInput.addEventListener('paste', (e) => {
            const pastedText = (e.clipboardData || window.clipboardData).getData('text');
            const result = processSettlementData(pastedText);

            if (result) {
                e.preventDefault();
                settlementInput.value = '';

                if (result.error) {
                    alert(result.error);
                    return;
                }

                navigator.clipboard.writeText(result.formattedText).then(() => {
                    showToast(`✅ [총 매출 ${result.totalSales}] 정산보고가 복사되었습니다!`);
                });
            }
        });
    }







    if (reservationInput) {
        reservationInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const keyword = reservationInput.value.trim().replace(/\s+/g, '');
                
                if (keyword === '퇴근하고싶다') {
                    e.preventDefault();
                    const isCottonCandy = document.body.getAttribute('data-theme') === 'cotton-candy';
                    
                    if (!isCottonCandy) {
                        document.body.setAttribute('data-theme', 'cotton-candy');
                        localStorage.setItem('frank_easter_theme', 'cotton-candy');
                        showToast('🏃💨');
                    } else {
                        document.body.removeAttribute('data-theme');
                        localStorage.removeItem('frank_easter_theme');
                        showToast('기본 테마로 변경');
                    }
                    reservationInput.value = '';
                } else if (keyword === '기본' || keyword === '프랭크') {
                    e.preventDefault();
                    document.body.removeAttribute('data-theme');
                    localStorage.removeItem('frank_easter_theme');
                    showToast('기본 테마로 변경');
                    reservationInput.value = '';
                }
            }
        });

        // 새로고침해도 유지
        if (localStorage.getItem('frank_easter_theme') === 'cotton-candy') {
            document.body.setAttribute('data-theme', 'cotton-candy');
        }
    }
});