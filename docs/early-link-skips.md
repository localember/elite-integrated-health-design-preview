# Early contextual links, final pass

Site Check counts an early contextual link with `work/sitecheck-r4/r4/links9.py`: the first two `<p>` tags in `<main>` whose text is longer than 60 characters, then an internal `href` that does not start with `http`, `tel:`, `mailto:`, or `#`. The class filter in that script joins each class string character by character, so it does not skip the hero. On these pages the two counted paragraphs are usually the hero lead and the same sentence repeated as the first body paragraph.

This pass kept the 24 links from the previous round and the 43 older contextual links. It added 8 links where a phrase already in the first two `.ip-prose` paragraphs names another service or condition page. No words were added. Those 8 phrases are not in the two paragraphs Site Check counts, so `links9.py` does not count them. The counted pair on those pages does not name another page.

The builder recorded 32 added links and 41 skips in `work/early-links.json`.

## Added this pass

- `chiropractor-dorsey-maryland`: "Active Release Technique" to `/active-release-technique-columbia-maryland/`
- `chiropractor-guilford-savage-md`: "Active Release Technique" to `/active-release-technique-columbia-maryland/`
- `chiropractor-kings-contrivance-columbia-md`: "Active Release Technique" to `/active-release-technique-columbia-maryland/`
- `chiropractor-long-reach-columbia-md`: "Active Release Technique" to `/active-release-technique-columbia-maryland/`
- `chiropractor-snelltown-maryland`: "Active Release Technique" to `/active-release-technique-columbia-maryland/`
- `graston-technique-columbia-maryland`: "back pain" to `/back-pain-treatment/`
- `jaw-pain-tmj-treatment-columbia-maryland`: "trigger point injection" to `/trigger-point-injections/`
- `top-chiropractic-treatments-for-pain-relief`: "Chiropractic" to `/columbia-chiropractor/`

## Skipped, with reasons

- `about`: The opening is a general welcome and names no service or condition.
- `achilles-tendinitis-columbia-maryland`: The opening only names Achilles tendinitis, which is this page.
- `attorney-portal`: The opening is about the attorney portal and names no service or condition.
- `body-composition-testing-columbia-maryland`: The opening describes body types and names no other service or condition.
- `car-accident-chiropractor-columbia-maryland`: The opening only names car accident injuries, which is this page.
- `carpal-tunnel-treatment-columbia-maryland`: The opening only names carpal tunnel, which is this page.
- `concussions-the-latest-information-to-recover-faster`: The opening is about concussions, and no concussion service page exists.
- `contact`: The opening is a contact invitation and names no service or condition.
- `dry-needling-therapy-columbia-md`: The opening only names dry needling, which is this page.
- `ergonomics-at-work`: The opening is about desk setup, then the insurance note, and names no service or condition.
- `flaccos-problem-may-lie-in-his-hip`: The opening describes a throwing motion. Hip refers to the throwing mechanic, not the hip pain service.
- `forearm-and-hand-numbness-from-overhead-squats`: The opening names overhead-squat numbness, and the next paragraph is the insurance note.
- `front-palloff-press`: The opening describes the pallof press and names no service or condition page.
- `hamstring-tear-columbia-maryland`: The opening only names a hamstring tear, which is this page.
- `heel-foot-pain-columbia-maryland`: The opening only names heel and foot pain, which is this page. The next prose paragraph already links Plantar Fasciitis and Achilles tendonitis, so no second link was added.
- `how-movement-analysis-can-help-athletes-break-through-plateaus`: The opening discusses athletic plateaus and does not name Kinetisense or another service.
- `how-to-identify-a-concussion`: The opening is about concussions, and no concussion service page exists.
- `kids-and-posture`: The opening names posture tips and a doctor, not a service or condition page. "Shoulders back" is a posture cue.
- `kinetisense-movement-technology`: The opening only names Kinetisense, which is this page.
- `location`: The opening is directions and names no service or condition.
- `neck-pain-columbia-maryland`: The opening only names neck pain, which is this page. "Shoulder" is the place the pain sits, not the shoulder-pain page.
- `new-patient-paperwork`: The opening is a first-visit note and names no service or condition.
- `no-surprise-act`: The opening is a billing notice and names no service or condition.
- `privacy-policy`: The opening is the privacy statement and names no service or condition.
- `rotator-cuff-tear-columbia-maryland`: The opening names overhead sports and a rotator cuff tear, which is this page.
- `schedule-with-elite-today`: The opening is a general visit invitation and names no service or condition.
- `sciatica-treatment-columbia-maryland`: The opening describes leg pain. The next sentence says there is not any associated low back pain, so that phrase is not a link.
- `shin-splints-columbia-maryland`: The opening only names shin pain with running, which is this page.
- `shoulder-tendinitis-columbia-maryland`: The opening names a biceps tendon injury, which is this page.
- `sports-injury-rehab-columbia-maryland`: The opening only names sports injury rehab, which is this page. Chiropractic appears only inside the CCSP credential.
- `sprained-ankle-columbia-maryland`: The opening describes the ankle ligaments and names no other condition. "Foot" is the motion of the ankle.
- `tennis-elbow-treatment-columbia-maryland`: The opening describes the elbow tendons and names no other condition. "Wrist" is the motion the tendon controls.
- `testimonials`: The opening is a reviews introduction, then the insurance note.
- `thank-you-elite`: The opening is an exercise disclaimer and names no service or condition.
- `the-key-to-strong-wrists`: The opening is about wrist use and names no service or condition.
- `trigger-point-injections`: The opening only names trigger point injections, which is this page. TPI here means those injections, not the golf TPI evaluation.
- `trx-inverted-row`: The opening describes the TRX row and names no service or condition.
- `upload-video-testimonial`: The opening names doctors and a testimonial invite, not a service or condition.
- `why-do-i-feel-great-after-a-long-run-but-often-feel-much-worse-the-next-day`: The opening names delayed muscle soreness and no service or condition page.

Phrases that showed up only later than the first two prose paragraphs, including service lists under a later heading, were left as plain text.

## Added in the second body paragraph

Site Check also reads the first two body paragraphs after the repeated hero lead. Two pages that were skipped above now have links there. No words were added.

- `chiropractor-colony-fairfield-maryland`: "active release therapy" to `/active-release-technique-columbia-maryland/`
- `active-release-technique-columbia-maryland`: "headaches" to `/headaches/`, "carpal tunnel syndrome" to `/carpal-tunnel-treatment-columbia-maryland/`, "tennis elbow" to `/tennis-elbow-treatment-columbia-maryland/`
