> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

This module has said that permission is a fact about a purpose rather than about a company, that a deletion has to reach every copy, and that the data you hold is not the same as the data you may use. Those are claims made in a course.

Here is a regulator's published finding about an organisation that granted another organisation access to a database, and then did not look at what the access was used for. There is no intrusion in this story and no stolen data. There is a form, a permission and nobody checking - which is the version a product manager is far more likely to cause.

## The idea

### What happened

Every fact below comes from a document published by the United Kingdom's Information Commissioner's Office: the **reprimand issued to the Department for Education on 2 November 2022**, case reference INV/0538/2020, addressed to the department's Data Protection Officer. Two further details come from the ICO's own **Annual Report and Financial Statements 2022/23**, and this lesson says each time when that is the source.

The Department for Education is the data controller for the Learning Records Service database. The reprimand states that the database "contains both personal and special category data and at the time of the incident there were 28 million records stored on it", and that "some of those records would have pertained to children aged 14 and over".

The reprimand's account of what went wrong is one sentence: "The DfE permitted third party access to the LRS database outside of the DfE and subsequent processing took place of some of that personal data (including children) for the purposes of age verification, without appropriate control or oversight." The investigation found the data "was processed in an insecure manner and for purposes that were not initially intended", and that the department "failed to be transparent about that processing".

The ICO found the department did not comply with two provisions: **Article 5(1)(a)**, lawfulness, fairness and transparency, because the data "was shared with third parties and further processed without an appropriate lawful basis and without the data subject's awareness"; and **Article 5(1)(f)**, integrity and confidentiality, because the department "failed to have adequate measures in place to prevent unauthorised or unlawful access to the LRS database". The reprimand was issued under **Article 58**. Read the instrument it names: the letter says the case was "considered under the General Data Protection Regulation (the GDPR)", while the five measures it then requires are written against the **UK GDPR**, which carries the same article numbers. It records that the ICO "considered issuing a fine of £10,030,000 (UK Sterling)", considered that amount "effective, proportionate and dissuasive", and issued a reprimand instead "due to a revised approach by the Commissioner to the public sector", adding that this "does not detract from the seriousness of this incident".

**The permission was granted once and never looked at again.** The finding that does the most work in the document is a single line: "The investigation found no regular checks were carried out on a user's activities which left the LRS database vulnerable to misuse." Access was not taken. It was given, through a registration process, and then nobody read what it was doing.

**The purpose drifted without the data moving.** The department permitted access; the processing that followed was for age verification, which the reprimand describes as "purposes that were not initially intended". No file was copied out of anywhere for this to happen. The same rows, in the same database, reached by the same granted credential, were used to answer a different question.

**The remedies are mostly product design.** The reprimand lists what had already been strengthened and applied to all organisations since February 2020: more verification steps at registration including checking an awarding organisation's accreditation; a requirement for "an estimate of the number of learners per annum"; a change so that "users will be required to select the reason for access from a defined list rather than writing free text"; the registration form updated to state the department's recourse if terms are breached; and checks "routinely run to identify excessive use and to de-register organisations who no longer use the LRS service". A dropdown instead of a free-text box, a declared volume, and a report that notices unusual use. None of that is cryptography.

**Five measures were required, and the first one is transparency.** The ICO required the department to improve transparency "so Data Subjects are aware and are able to exercise their Data Subject rights, in order to satisfy the requirements of article 5 (1)(a)"; to keep reviewing internal security procedures; to communicate changes to staff; to complete "a thorough and detailed Data Protection Impact Assessment" to improve compliance with Articles 35 and 36; and to continue data protection training.

### What the primary documents do not say

**They do not name the third party, and they do not say how many records it reached.** The reprimand says access was permitted and that "some of that personal data" was processed. The 28 million is the number of records stored on the database at the time - a size, not a count of people affected and not a count of records accessed. The document contains no second figure of any kind about the scale of the processing.

**They do not mention gambling.** The word does not appear in the reprimand. The connection is made in the ICO's own Annual Report 2022/23, which cites at footnote 28 a November 2022 news item at an address reading "department-for-education-warned-after-gambling-companies-benefit-from-learning-records-database", and whose timeline entry for that month reads "Department for Education reprimanded over misuse of the personal information of up to 28m children". That news item is no longer retrievable at the cited address. Note what happens to the number between the two documents: the reprimand gives the size of a database, and the one-line summary gives a ceiling - "up to 28m" - for the people involved. Both statements are the same organisation's and neither is wrong. They answer different questions, and only one of them is the one a headline will ask.

**They do not describe an attack.** Nothing here is hacking, theft or a leak. The reprimand does use the word unauthorised, of the processing, of the sharing, and under Article 5(1)(f) of access to the database. It also records that the department "permitted third party access", and that the access "granted to the third party involved in this incident, has been permanently removed by the DfE". Nobody broke in. Read which noun the word is attached to each time it appears, because the one most people assume - an intrusion - is the one the document never describes.

**They do not give a period.** The reprimand states no start date, no end date and no duration for the third party's access or the processing. February 2020 appears only as the date of a compulsory audit that the document says "did not arise as a consequence of this incident", and as the date from which the strengthened registration process applied.

**They do not find harm to any individual.** No claim of distress, loss or damage to any data subject appears in the reprimand, and the reprimand gives no number of affected people. What it does record is that data subjects "were unaware of the processing and could not object or otherwise withdraw from this processing", which is a finding about rights rather than about harm. The findings are about controls, purpose and transparency.

## Common mistakes

- **Treating "we granted access" as a decision that stays made.** A credential issued in 2017 is still live in 2022 unless something looks at it. Every grant needs a review date and a named person, in the same ticket that creates it.
- **Designing an access request form that cannot be audited.** A free-text reason for access is unreadable at scale, so nobody reads it. A defined list and a declared volume turn the same question into something a report can check, which is why those were the fixes.
- **Reading a count of rows as a count of people.** The database held 28 million records; how many were reached is not in the document. Say which number you have and what its denominator is, particularly when the larger one is the one that travels.
- **Measuring your data risk by your security.** The ICO did find a breach of Article 5(1)(f), integrity and confidentiality - and it found it in the absence of oversight, not in a broken control: the data stayed where it was and the access was granted deliberately. Purpose and oversight are a separate column from encryption and passwords.
- **Reading an enforcement outcome as a severity rating.** The ICO considered £10,030,000 and issued a reprimand, stating the choice turned on a revised approach to the public sector and did not reduce the seriousness. The penalty is a fact about policy as well as about conduct.

## Try it

Pocketwise's analytics team wants to give a research agency read access to the warehouse for a user study - the same tables the product team uses, for three months, under a contract.

Using this case, write the two conditions you would attach before the access is granted.

**Expected result:** both conditions are about what happens after the grant, because the grant itself is the part everyone gets right. **One: the access states its purpose in a form a report can check, and expires.** A named purpose chosen from a list rather than typed in free text, a declared volume of records, an end date that removes the credential without anyone remembering to, and a review date before it. **Two: somebody reads the usage, on a schedule, and the owner is a person rather than a team.** What was queried, how much, and whether it matches the declared purpose - which is exactly the check whose absence the ICO recorded. A third answer, if you want one: the fields in that warehouse copy were collected to run a spending tracker, so a research use is a second purpose and goes to Shalini Iyer before the contract, not after it. If your answer was to require a stronger contract, notice what a contract is: a statement of what somebody promised to do, which is only as good as the first time anybody checks whether they did it.

## Recap

- The Information Commissioner's Office issued a reprimand to the United Kingdom's Department for Education on 2 November 2022, case reference INV/0538/2020, finding breaches of Articles 5(1)(a) and 5(1)(f) after the department permitted third party access to the Learning Records Service database and processing followed for age verification, "without appropriate control or oversight".
- The ICO considered a fine of £10,030,000 and issued a reprimand instead, citing a revised approach to the public sector, and stated that this did not detract from the seriousness.
- The line that explains the whole case is that "no regular checks were carried out on a user's activities". The access was granted through a registration form and then never read.
- The published fixes are product design: a defined list instead of free text, a declared number of learners per year, accreditation checks, and routine reports for excessive use.
- The reprimand gives the database size - 28 million records at the time, some pertaining to children aged 14 and over - and no figure for how many records were reached. Quote the number you have, and say what it counts.
