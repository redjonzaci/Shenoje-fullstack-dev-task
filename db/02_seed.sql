-- Shënime Takimesh: seed data (generated, deterministic). Do not edit by hand.
BEGIN;
INSERT INTO users (id, name, email, created_at) OVERRIDING SYSTEM VALUE VALUES (1, 'Arta Krasniqi', 'arta@shembull.al', '2026-08-01T09:00:00Z');
INSERT INTO users (id, name, email, created_at) OVERRIDING SYSTEM VALUE VALUES (2, 'Besnik Hoxha', 'besnik@shembull.al', '2026-08-01T09:00:00Z');
INSERT INTO users (id, name, email, created_at) OVERRIDING SYSTEM VALUE VALUES (3, 'Drita Berisha', 'drita@shembull.al', '2026-08-01T09:00:00Z');
INSERT INTO users (id, name, email, created_at) OVERRIDING SYSTEM VALUE VALUES (4, 'Erion Shehu', 'erion@shembull.al', '2026-08-01T09:00:00Z');
INSERT INTO users (id, name, email, created_at) OVERRIDING SYSTEM VALUE VALUES (5, 'Fatjona Gashi', 'fatjona@shembull.al', '2026-08-01T09:00:00Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (1, 1, 'Takimi javor i produktit', '## Vendimet
- Heqim importuesin e vjetër
- Çmimet i rishikojmë pas fazës beta

## Detyrat
- [ ] Përditëso planin e produktit
- [ ] Dërgoji klientit përmbledhjen e sigurisë', '2026-10-23T16:15:00.000Z', 3240, '2026-10-23T17:13:00.000Z', '2026-10-23T17:13:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (2, 1, 'Planifikimi i sprintit', 'Takim i shkurtër. Asgjë nuk na bllokon.', '2026-10-17T17:45:00.000Z', 1380, '2026-10-17T19:09:00.000Z', '2026-10-20T13:39:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (3, 1, 'Rishikimi i dizajnit: regjistrimi', '**Përfundimi kryesor:** kërkimi është i ngadaltë kur ka shumë shënime. Duhet një indeks në bazën e të dhënave.', '2026-09-18T06:45:00.000Z', 840, '2026-09-18T07:09:00.000Z', '2026-09-18T09:19:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (4, 2, 'Telefonata me klientin: Alba Trade', '### Hapat e radhës
1. Faqja në celular prishet nën 360 piksel
2. Dizajni për gjendjen bosh
3. Alarm kur certifikata është gati të skadojë', '2026-10-30T09:45:00.000Z', 840, '2026-10-30T11:02:00.000Z', '2026-10-30T11:02:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (5, 2, 'Retrospektiva e sprintit', 'Klienti kërkon eksport në PDF dhe që të dhënat të ruhen në BE. _Marrëveshje e madhe nëse e fitojmë._', '2026-10-25T12:15:00.000Z', 840, '2026-10-25T12:49:00.000Z', '2026-10-25T12:49:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (6, 2, 'Diskutim për çmimet', '- Regjistrimet u rritën 12% krahasuar me javën e kaluar
- Largimi i klientëve mbeti i njëjtë
- Aktivizimi mbetet pika jonë e dobët', '2026-11-10T16:00:00.000Z', 3480, '2026-11-10T16:21:00.000Z', '2026-11-10T16:21:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (7, 3, 'Intervistë: zhvillues frontend', 'Ramë dakord: secili redakton vetëm shënimet e veta. Shënimet e ndara me të tjerët janë vetëm për lexim.', '2026-11-16T00:45:00.000Z', 720, '2026-11-16T02:04:00.000Z', '2026-11-16T02:04:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (8, 3, 'Plani i tremujorit të katërt', 'Shkaku: certifikata kishte skaduar. Zgjidhja: rinovim automatik dhe alarm.

> Kjo nuk duhet të ndodhë më.', '2026-10-01T01:00:00.000Z', 3720, '2026-10-01T02:06:00.000Z', '2026-10-01T22:10:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (9, 4, 'Analiza e incidentit: hyrja në llogari', 'Dy kandidatë shumë të mirë. I kalojmë të dy në raundin e fundit dhe tu dërgojmë detyrën me shtëpi.', '2026-09-28T18:45:00.000Z', 2820, '2026-09-28T19:44:00.000Z', '2026-09-30T02:37:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (10, 1, 'Takim me partnerët: Banka Lindore', 'Ide nga përdoruesit: modaliteti i errët, shkurtore në tastierë dhe më pak hapa gjatë regjistrimit.', '2026-10-07T17:15:00.000Z', 1980, '2026-10-07T18:34:00.000Z', '2026-10-07T18:34:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (11, 1, 'Përgatitja e demonstrimit', 'Ngjitur nga biseda: <script>alert("xss")</script> sigurohuni që kjo shfaqet si tekst dhe jo si HTML.', '2026-11-03T05:30:00.000Z', 1500, '2026-11-03T06:18:00.000Z', '2026-11-03T06:18:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (12, 1, 'Rishikimi i shitjeve', 'Shënim me `kod`, një [lidhje](https://example.com) dhe një tabelë:

| Treguesi | Vlera |
|---|---|
| Të ardhurat mujore | 42 mijë € |
| Largimi i klientëve | 2,1% |', '2026-09-08T21:30:00.000Z', 1740, '2026-09-08T22:27:00.000Z', '2026-09-08T22:27:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (13, 2, 'Buxheti i marketingut', 'Shënime të gjata nga takimi.

- Pika 1: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 2: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 3: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 4: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 5: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 6: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 7: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 8: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 9: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 10: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 11: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 12: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.', '2026-10-10T22:00:00.000Z', 3960, '2026-10-10T23:14:00.000Z', '2026-10-11T07:25:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (14, 2, 'Trajnimi i ekipit të ri', 'Juristët po e rishikojnë kontratën. Afati është fundi i muajit, ndaj duhet tu dërgojmë komentet deri të enjten.', '2026-10-24T06:30:00.000Z', 2100, '2026-10-24T07:56:00.000Z', '2026-10-25T16:03:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (15, 2, 'Strategjia e rinovimeve', 'Ti dërgojmë klientit përmbledhjen e sigurisë javën tjetër dhe tju kthehemi me një ofertë të re.', '2026-10-26T16:30:00.000Z', 600, '2026-10-26T17:06:00.000Z', '2026-10-28T10:19:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (16, 3, 'Rishikimi i aksesueshmërisë', 'Plani për tremujorin:
- Lansimi i aplikacionit për Windows
- Lidhja me kalendarin
- Më shumë gjuhë për transkriptimin', '2026-09-26T03:45:00.000Z', 2040, '2026-09-26T04:59:00.000Z', '2026-09-26T04:59:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (17, 3, 'Takim me kontabilitetin', 'Buxheti i marketingut rritet me 15%. Fushata e parë nis në janar.', '2026-10-15T23:15:00.000Z', 1680, '2026-10-15T23:55:00.000Z', '2026-10-15T23:55:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (18, 4, 'Takim 1:1', 'Kontabiliteti kërkon faturat e muajit deri më 5 dhjetor. Mos harroni tua dërgoni me kohë.', '2026-10-23T11:00:00.000Z', 2340, '2026-10-23T12:22:00.000Z', '2026-10-23T12:22:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (19, 1, 'Takimi javor i produktit', 'Ekipi i ri e mbaroi trajnimin. Pyetjet më të shpeshta i mbledhim në një dokument të përbashkët.', '2026-09-16T14:45:00.000Z', 3660, '2026-09-16T15:25:00.000Z', '2026-09-17T21:51:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (20, 1, 'Planifikimi i sprintit', 'Demonstrimi shkoi mirë. Klienti dëshiron një takim tjetër javën që vjen për tia treguar edhe drejtorit.', '2026-10-03T05:00:00.000Z', 1680, '2026-10-03T05:49:00.000Z', '2026-10-05T23:52:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (21, 1, 'Rishikimi i dizajnit: regjistrimi', '## Vendimet
- Heqim importuesin e vjetër
- Çmimet i rishikojmë pas fazës beta

## Detyrat
- [ ] Përditëso planin e produktit
- [ ] Dërgoji klientit përmbledhjen e sigurisë', '2026-10-21T19:30:00.000Z', 4440, '2026-10-21T20:53:00.000Z', '2026-10-21T20:53:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (22, 2, 'Telefonata me klientin: Alba Trade', 'Takim i shkurtër. Asgjë nuk na bllokon.', '2026-09-23T20:00:00.000Z', 2580, '2026-09-23T20:55:00.000Z', '2026-09-26T01:22:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (23, 2, 'Retrospektiva e sprintit', '**Përfundimi kryesor:** kërkimi është i ngadaltë kur ka shumë shënime. Duhet një indeks në bazën e të dhënave.', '2026-11-23T02:45:00.000Z', 2100, '2026-11-23T03:40:00.000Z', '2026-11-23T03:40:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (24, 2, 'Diskutim për çmimet', '### Hapat e radhës
1. Faqja në celular prishet nën 360 piksel
2. Dizajni për gjendjen bosh
3. Alarm kur certifikata është gati të skadojë', '2026-10-22T13:45:00.000Z', 4140, '2026-10-22T14:37:00.000Z', '2026-10-24T16:16:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (25, 3, 'Intervistë: zhvillues frontend', 'Klienti kërkon eksport në PDF dhe që të dhënat të ruhen në BE. _Marrëveshje e madhe nëse e fitojmë._', '2026-11-16T23:00:00.000Z', 1080, '2026-11-16T23:37:00.000Z', '2026-11-17T03:03:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (26, 3, 'Plani i tremujorit të katërt', '- Regjistrimet u rritën 12% krahasuar me javën e kaluar
- Largimi i klientëve mbeti i njëjtë
- Aktivizimi mbetet pika jonë e dobët', '2026-10-29T07:45:00.000Z', 1680, '2026-10-29T08:21:00.000Z', '2026-10-29T08:21:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (27, 4, 'Analiza e incidentit: hyrja në llogari', 'Ramë dakord: secili redakton vetëm shënimet e veta. Shënimet e ndara me të tjerët janë vetëm për lexim.', '2026-09-17T14:30:00.000Z', 4200, '2026-09-17T15:35:00.000Z', '2026-09-17T15:35:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (28, 1, 'Takim me partnerët: Banka Lindore', 'Shkaku: certifikata kishte skaduar. Zgjidhja: rinovim automatik dhe alarm.

> Kjo nuk duhet të ndodhë më.', '2026-09-22T19:30:00.000Z', 1920, '2026-09-22T19:58:00.000Z', '2026-09-22T19:58:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (29, 1, 'Përgatitja e demonstrimit', 'Dy kandidatë shumë të mirë. I kalojmë të dy në raundin e fundit dhe tu dërgojmë detyrën me shtëpi.', '2026-09-28T16:30:00.000Z', 1980, '2026-09-28T16:57:00.000Z', '2026-09-28T16:57:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (30, 1, 'Rishikimi i shitjeve', 'Ide nga përdoruesit: modaliteti i errët, shkurtore në tastierë dhe më pak hapa gjatë regjistrimit.', '2026-09-25T12:30:00.000Z', 4260, '2026-09-25T13:23:00.000Z', '2026-09-25T13:23:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (31, 2, 'Buxheti i marketingut', 'Ngjitur nga biseda: <script>alert("xss")</script> sigurohuni që kjo shfaqet si tekst dhe jo si HTML.', '2026-10-10T17:45:00.000Z', 3120, '2026-10-10T18:10:00.000Z', '2026-10-10T18:10:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (32, 2, 'Trajnimi i ekipit të ri', 'Shënim me `kod`, një [lidhje](https://example.com) dhe një tabelë:

| Treguesi | Vlera |
|---|---|
| Të ardhurat mujore | 42 mijë € |
| Largimi i klientëve | 2,1% |', '2026-09-15T14:30:00.000Z', 780, '2026-09-15T15:44:00.000Z', '2026-09-15T15:44:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (33, 2, 'Strategjia e rinovimeve', 'Shënime të gjata nga takimi.

- Pika 1: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 2: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 3: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 4: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 5: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 6: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 7: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 8: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 9: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 10: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 11: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.
- Pika 12: e diskutuam gjatë dhe ramë dakord tia kthehemi kur të kemi më shumë të dhëna nga përdoruesit e fazës beta.', '2026-11-18T20:15:00.000Z', 3540, '2026-11-18T21:05:00.000Z', '2026-11-18T21:05:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (34, 3, 'Rishikimi i aksesueshmërisë', 'Juristët po e rishikojnë kontratën. Afati është fundi i muajit, ndaj duhet tu dërgojmë komentet deri të enjten.', '2026-09-15T03:45:00.000Z', 840, '2026-09-15T04:28:00.000Z', '2026-09-15T19:11:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (35, 3, 'Takim me kontabilitetin', 'Ti dërgojmë klientit përmbledhjen e sigurisë javën tjetër dhe tju kthehemi me një ofertë të re.', '2026-11-07T04:45:00.000Z', 3780, '2026-11-07T05:46:00.000Z', '2026-11-08T08:59:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (36, 4, 'Takim 1:1', 'Plani për tremujorin:
- Lansimi i aplikacionit për Windows
- Lidhja me kalendarin
- Më shumë gjuhë për transkriptimin', '2026-10-10T06:00:00.000Z', 2880, '2026-10-10T06:35:00.000Z', '2026-10-11T22:33:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (37, 1, 'Takimi javor i produktit', 'Buxheti i marketingut rritet me 15%. Fushata e parë nis në janar.', '2026-09-28T15:30:00.000Z', 1020, '2026-09-28T15:58:00.000Z', '2026-09-28T15:58:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (38, 1, 'Planifikimi i sprintit', 'Kontabiliteti kërkon faturat e muajit deri më 5 dhjetor. Mos harroni tua dërgoni me kohë.', '2026-11-27T03:00:00.000Z', 2280, '2026-11-27T03:38:00.000Z', '2026-11-29T01:43:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (39, 1, 'Rishikimi i dizajnit: regjistrimi', 'Ekipi i ri e mbaroi trajnimin. Pyetjet më të shpeshta i mbledhim në një dokument të përbashkët.', '2026-10-30T19:00:00.000Z', 2520, '2026-10-30T19:24:00.000Z', '2026-10-31T03:34:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (40, 2, 'Telefonata me klientin: Alba Trade', 'Demonstrimi shkoi mirë. Klienti dëshiron një takim tjetër javën që vjen për tia treguar edhe drejtorit.', '2026-09-06T17:45:00.000Z', 1860, '2026-09-06T18:27:00.000Z', '2026-09-07T08:45:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (41, 2, 'Retrospektiva e sprintit', '## Vendimet
- Heqim importuesin e vjetër
- Çmimet i rishikojmë pas fazës beta

## Detyrat
- [ ] Përditëso planin e produktit
- [ ] Dërgoji klientit përmbledhjen e sigurisë', '2026-10-12T06:30:00.000Z', 2940, '2026-10-12T07:59:00.000Z', '2026-10-12T07:59:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (42, 2, 'Diskutim për çmimet', 'Takim i shkurtër. Asgjë nuk na bllokon.', '2026-09-15T03:15:00.000Z', 2520, '2026-09-15T04:31:00.000Z', '2026-09-15T04:31:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (43, 3, 'Intervistë: zhvillues frontend', '**Përfundimi kryesor:** kërkimi është i ngadaltë kur ka shumë shënime. Duhet një indeks në bazën e të dhënave.', '2026-09-08T23:30:00.000Z', 1860, '2026-09-09T00:42:00.000Z', '2026-09-09T08:23:00.000Z');
INSERT INTO notes (id, user_id, title, body, meeting_at, duration_sec, created_at, updated_at) OVERRIDING SYSTEM VALUE VALUES (44, 3, 'Plani i tremujorit të katërt', '### Hapat e radhës
1. Faqja në celular prishet nën 360 piksel
2. Dizajni për gjendjen bosh
3. Alarm kur certifikata është gati të skadojë', '2026-09-20T15:15:00.000Z', 3960, '2026-09-20T16:20:00.000Z', '2026-09-20T16:20:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (3, 3, '2026-09-18T08:09:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (6, 3, '2026-11-10T17:21:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (9, 3, '2026-09-28T20:44:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (12, 5, '2026-09-08T23:27:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (15, 3, '2026-10-26T18:06:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (18, 5, '2026-10-23T13:22:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (21, 3, '2026-10-21T21:53:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (24, 5, '2026-10-22T15:37:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (27, 5, '2026-09-17T16:35:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (30, 2, '2026-09-25T14:23:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (33, 1, '2026-11-18T22:05:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (36, 1, '2026-10-10T07:35:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (39, 2, '2026-10-30T20:24:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (42, 5, '2026-09-15T05:31:00.000Z');
INSERT INTO note_shares (note_id, user_id, shared_at) VALUES (42, 3, '2026-09-15T05:31:00.000Z');
INSERT INTO trash (user_id, note_id, created_at) VALUES (2, 5, '2026-10-28T12:49:00.000Z');
INSERT INTO trash (user_id, note_id, created_at) VALUES (4, 9, '2026-10-09T19:44:00.000Z');
INSERT INTO trash (user_id, note_id, created_at) VALUES (1, 12, '2026-09-10T22:27:00.000Z');
INSERT INTO trash (user_id, note_id, created_at) VALUES (1, 20, '2026-10-11T05:49:00.000Z');
INSERT INTO trash (user_id, note_id, created_at) VALUES (2, 31, '2026-10-16T18:10:00.000Z');
INSERT INTO trash (user_id, note_id, created_at) VALUES (2, 40, '2026-09-16T18:27:00.000Z');
SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT MAX(id) FROM users));
SELECT setval(pg_get_serial_sequence('notes', 'id'), (SELECT MAX(id) FROM notes));
SELECT setval(pg_get_serial_sequence('trash', 'id'), (SELECT MAX(id) FROM trash));
COMMIT;
