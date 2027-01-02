# Check of Yi Xu's Testing Files (2 January 2027)

Files checked: User Acceptance Test Report, User Testing Results Sheet, Music Genre Tagging Accuracy Test, Frontend and Backend Automated Test Reports, Android and iOS Compatibility Test Report, Non-Functional Requirements Test Report.

His message: he has no SUS, you can drop it if not needed, and the last thing is to make the testing story the same in both reports ("统一口径").

## 1. Where our two versions disagree

| Topic | My report and slides now | Yi Xu's files | Which to keep |
|---|---|---|---|
| Who answered the children's questions | 7 on video, 2 in photos only, many answers "Not observed" | 8 answered every question (P1 to P8), P9 has high support needs and was observed only | **His.** He watched every video with sound and filled each answer |
| Discomfort | "One covered his forehead during a story" | No one covered ears, startled or asked to stop. Hand on forehead was seen for P3, P5, P6 and P7 but marked as a normal reading habit, not discomfort | **His.** Say "no signs of discomfort" |
| Piano | "Favourite for all 3 who tried it" | All 8 played it. Happy 2, Okay 6. Liked most: Piano 1 | **His** |
| Al-Quran | "Accepted by 4 students" | All 8 rated it Happy. Liked most: Al-Quran 3 | **His** |
| Liked the app (A21) | Mostly "Okay" | Happy 8 | **His** |
| Weak point | Not mentioned | Mascot and buttons mostly "Okay", about 5 helps each (mostly piano keys and replay) | **His.** This is honest and shows you know what to improve |
| Caregiver instrument | 21 questions on my modules plus SUS, sent by WhatsApp, all top answers, SUS 100 | 18 statements (C1 to C18) plus 5 open questions, answered by the same ustaz | **His**, see section 2 |
| Automated tests | 209 (108 backend + 101 frontend) | Frontend report says 101 (209 total), but the NFR report says 114 frontend (222 total) after a new Al-Quran test | **Ask him** which run is final. Both reports and slides must use one number |
| NFR results | Table 9.12 marks 12 NFRs "Met", NFR20 still "[[time the endpoints]]" | All 21 tested: 16 met, 5 partly met (NFR1, NFR3, NFR4, NFR17, NFR18), with real timings (NFR7 0.77 s, NFR20 0.68 s) | **His.** It also answers Dr. Chiam's Viva 1 comment that NFRs must be testable and measured |
| Laravel version | Laravel 11 | Laravel 12.57.0 (this is what composer.lock in the app repo says) | **His.** My report is wrong here |

## 2. The caregiver answers do not match

The ustaz's answers to Yi Xu's form and to your WhatsApp questions point in different directions:

| What was asked | Your WhatsApp questions | Yi Xu's form |
|---|---|---|
| Uploading a story | B5: Easy | C12 "easy to make or upload an audiobook": **3** (neutral) |
| Smart tips and insights | B7, B9: Easy. B11: Yes | C10 "insights and smart tips help me understand what works": **3** |
| Community Hub | B14 to B16: Easy, Yes, Yes | C21: "least useful is the community hub, I have not tried to engage with other caregivers yet" |
| What to improve | B21: None suggested | C23: "making the UI simpler" |
| SUS | 100 | Not used |

Both can't go into the reports as they are. A SUS of 100 next to "make the UI simpler" and neutral scores on upload and smart tips would be the first thing the panel asks about, and Yi Xu's report will be read in the same viva.

**Recommendation:** use Yi Xu's Part C as the caregiver result in both reports and drop the SUS, as he suggested. His form was filled in on the day with a 1 to 5 scale and open answers, and it gives a believable picture: median 5, strong on music safety, privacy and the Guardian PIN, neutral on upload and smart tips, and a clear suggestion (simpler UI). Your Caregiver (Ustaz) tab can stay in the sheet as an informal follow-up, but it should not be the main result.

## 3. What would change if you agree

- **Report, Section 9.6 (UAT):** fill the empty Tables 9.9 and 9.10 and Sections 9.6.4 and 9.6.5 with Yi Xu's counts. This also removes the placeholders.
- **Report, Section 9.7 (caregiver):** replace the SUS 100 table with Part C (C1 to C18 and the open answers), and keep the limitation that it is one caregiver.
- **Report, Section 9.8 (NFRs):** use his 21 results, including the 5 "partly met".
- **Report:** Laravel 11 becomes Laravel 12. Update the abstract sentence and Table 10.1.
- **Slides 3, 12, 13 and 15 and the script:** new UAT bullets, no SUS, and the agreed test total.
- **AI usage log and Viva 1 check:** small wording updates to match.

## 4. Reply you can send Yi Xu

> 看了你的 UAT 报告和 results sheet，很完整，我这边统一用你的数据：学生部分用你的 P1 到 P9，caregiver 用你的 Part C，SUS 我拿掉。有两个要跟你确认：(1) 前端测试到底是 101 还是 114？你的 Frontend 报告写 101，NFR 报告写 114，总数 222，我们两份报告和 slides 要用同一个数字。(2) Laravel 是 12 不是 11，我的报告会改，你的也检查一下。还有 NFR 结果我会照你的 21 条（16 met，5 partly met）写进我的报告。

## Done (2 January 2027)

All the changes in section 3 were made in the report, slides 3, 12, 13 and 15, and the script. The test total is 222 (108 backend + 114 frontend), confirmed by Yi Xu's updated reports.

## Update 2 Jan 2027: private communities

The Community Hub changed so each caregiver starts their own private community and others join only with an invite code (it used to be one shared community anyone could join with one tap). This added 10 tests, so the totals are now **232 automated tests (115 backend with 860 assertions, 117 frontend)**. My report, slides 8, 12 and 15, and the script use 232.

**Tell Yi Xu** to change 222 to 232 (and 108 to 115, 114 to 117) in his report and NFR report, so both reports match.
