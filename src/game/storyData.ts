import {
  ChapterCardData,
  DifficultyMode,
  GameSettings,
  NoteRecord,
  TouchControlMode,
  ZoneId,
} from './types';

export const TOUCH_MODE_ORDER: TouchControlMode[] = ['auto', 'on', 'off'];

export function normalizeTouchControls(value: unknown): TouchControlMode {
  return value === 'on' || value === 'off' ? value : 'auto';
}

export const DIFFICULTY_ORDER: DifficultyMode[] = ['easy', 'normal', 'hard'];

export const DIFFICULTY_CONFIG: Record<
  DifficultyMode,
  {
    label: string;
    shortDesc: string;
    batteryDrainMult: number;
  }
> = {
  easy: {
    label: 'Relaxed',
    shortDesc: '0.6x gentle camcorder battery drain',
    batteryDrainMult: 0.6,
  },
  normal: {
    label: 'Standard',
    shortDesc: '1.0x realistic Betamovie battery drain',
    batteryDrainMult: 1.0,
  },
  hard: {
    label: 'Extended',
    shortDesc: '1.5x brisk battery drain',
    batteryDrainMult: 1.5,
  },
};

export function normalizeDifficulty(value: unknown): DifficultyMode {
  return value === 'normal' || value === 'hard' ? value : 'easy';
}

export const STARTING_NOTE_IDS = ['note_alvaro_diary_1', 'note_alvaro_diary_2'] as const;
export const EXORCISM_NOTE_IDS = ['note_alvaro_exorcism_1', 'note_alvaro_exorcism_2'] as const;

export const EXORCISM_RITE_STANZAS = [
  {
    step: 'VERSE I // REJECT THE MIMICRY',
    latin: 'Exorcizo te, spiritus mendax Marbas, per nomen Creatoris: non es Elizabeth, cuius anima in caelo quiescit.',
    english: 'I adjure thee, lying spirit Marbas, by the Creator’s name: you are not Elizabeth, whose soul rests in heaven.',
    cue: 'Strike the Brass Crucifix forward into the black mist.',
  },
  {
    step: 'VERSE II // EXPOSE THE CRIME',
    latin: 'Crux sacra sit mihi lux: non draco sit mihi dux. Cedant tenebrae et falsae effigies sanguinis.',
    english: 'Let the Holy Cross be my light; never let the deceiver lead me. Let darkness and false images of blood yield.',
    cue: 'Hold the Crucifix steady while Marbas recoils toward the bricked-up wall.',
  },
  {
    step: 'VERSE III // BIND AND BANISH',
    latin: 'Vade retro, Marbas! In nomine Patris et Filii, obmutesce et descende in abyssum.',
    english: 'Begone, Marbas! In the name of the Father and the Son, fall silent and be cast back into the abyss.',
    cue: 'Seal the Latin rite and force Marbas behind the mortar.',
  },
] as const;

export const ZONE_METADATA: Record<
  ZoneId,
  { title: string; subtitle: string; tapeMarker: string }
> = {
  first_floor: {
    title: 'Wretchwood State Hospital — First Floor (1F)',
    subtitle: 'Grand Lobby, Enclosed SE ER, Triage & Admissions, Outpatient Clinics & Utility Plant',
    tapeMarker: 'WSH-1984 // FLOOR 1F',
  },
  inpatient_wing: {
    title: 'Wretchwood State Hospital — Inpatient & Nursing Wing',
    subtitle: 'Standalone NW Wing · Rooms 1–12, Private Suites, Rehab, Family Lounge & Isolation',
    tapeMarker: 'WSH-1984 // INPATIENT',
  },
  forensic_wing: {
    title: 'Wretchwood State Hospital — Restricted Diagnostic & Forensic Spine',
    subtitle: 'Standalone Pavilion · Blood Bank/Stat Lab, Radiology, 8-Bed ICU, B1-East Freight Lift, Coroner & Detention',
    tapeMarker: 'WSH-1984 // DIAGNOSTIC',
  },
  second_floor: {
    title: 'Wretchwood State Hospital — Second Floor (2F)',
    subtitle: 'Admin Archive, Freight Lift, Sleep/Neuro Suite 204, OB & Nursery, Surgical Vestibule & Nursing Admin 203',
    tapeMarker: 'WSH-1984 // FLOOR 2F',
  },
  mental_ward: {
    title: 'Wretchwood State Hospital — Mental & Maternity Psych Wing (2A/2B)',
    subtitle: 'Dayroom, ECT Suite, Ward 2A, Padded Seclusion 2B & Hydrotherapy',
    tapeMarker: 'WSH-1984 // PSYCH 2A/2B',
  },
  ward_01: {
    title: 'Wretchwood State Hospital — Ward 01 Male',
    subtitle: 'South-West Wing · 8-Bed Patient Bay & Tiled Washroom',
    tapeMarker: 'WSH-1984 // WARD 01',
  },
  ward_02: {
    title: 'Wretchwood State Hospital — Ward 02 Female & Bay 7',
    subtitle: 'South-East Wing · Female Inpatient Bay & Tampered Stall 2',
    tapeMarker: 'WSH-1984 // WARD 02',
  },
  prison: {
    title: 'Wretchwood State Hospital — Detention Block',
    subtitle: 'North-West Wing · Cells 1–8, Control Booth & Main Relay Fuse',
    tapeMarker: 'WSH-1984 // DETENTION',
  },
  autopsy: {
    title: 'Wretchwood State Hospital — 2F Surgery Suite (OR-1 & Room Z)',
    subtitle: 'Floor 2F Operating Room 1 · Anesthesia Prep, Observation Glass & 1978 Craniotomy Site',
    tapeMarker: 'WSH-1984 // 2F OR & ROOM Z',
  },
  mortuary: {
    title: 'Wretchwood State Hospital — Sub-Level Post-Mortem Annex',
    subtitle: 'Beyond 1974 Sealed Bulkhead · Body Intake, Autopsy & Prepare, Mortuary 01 & Cold Storage (-18°C)',
    tapeMarker: 'WSH-1984 // POST-MORTEM',
  },
  basement: {
    title: 'Wretchwood State Hospital — Sub-Level B1-West Boiler & Lab',
    subtitle: 'Bricked-Up Boiler Wall, Clinical Incinerator, Central Laundry & Dr. Thorne’s Hidden Lab',
    tapeMarker: 'WSH-1984 // BASEMENT B1-W',
  },
  basement_service: {
    title: 'Wretchwood State Hospital — Sub-Level B1-East Supply & Freight',
    subtitle: 'Staff Freight Elevator · Central Supply, Microfilm Vault & Sealed 1974 Bulkhead Doors',
    tapeMarker: 'WSH-1984 // B1-EAST',
  },
  third_floor: {
    title: 'Wretchwood State Hospital — Third Floor (3F) Executive Penthouse',
    subtitle: 'Crimson Damask Rotunda, Supt. Thorne’s Office & Quarters, Boardroom, Chapel, Medical Library & Machine Room',
    tapeMarker: 'WSH-1984 // FLOOR 3F',
  },
  third_floor_quarters: {
    title: 'Wretchwood State Hospital — 3F Resident Staff Quarters & Canteen',
    subtitle: 'Standalone West Wing · On-Call Bunk Rooms 301–304, Shared Bath, Physicians’ Lounge & Mess Hall',
    tapeMarker: 'WSH-1984 // 3F QUARTERS',
  },
  third_floor_solarium: {
    title: 'Wretchwood State Hospital — 3F Medical Auditorium, OT & Pharmacy',
    subtitle: 'Standalone East Wing · Tiered Lecture Amphitheater, Occupational Therapy Studio, Narcotics Vault & Roof Stair',
    tapeMarker: 'WSH-1984 // 3F AUDITORIUM',
  },
};

export const CHAPTER_CARDS: Record<ZoneId, ChapterCardData> = {
  first_floor: {
    number: '1984 // FLOOR 1F',
    title: 'Grand Lobby, Enclosed ER & Clinical Core',
    subtitle: 'PI Blake Williams · Elizabeth Franklin Missing Since Feb 1978',
  },
  inpatient_wing: {
    number: '1984 // INPATIENT',
    title: 'Inpatient & Private Nursing Wing',
    subtitle: 'Rooms 1–12, Private Suites, Rehab Therapy, Family Lounge & Isolation',
  },
  forensic_wing: {
    number: '1984 // RESTRICTED',
    title: 'Diagnostic, 8-Bed ICU & Forensic Spine',
    subtitle: 'Blood Bank/Stat Lab, Radiology, 8-Bed ICU, B1-East Freight Lift, Coroner & Detention',
  },
  second_floor: {
    number: 'Floor 2F',
    title: 'Surgery Access, Nursing Admin & Suite 204',
    subtitle: '2F Surgical Vestibule, Nursing Admin 203, Records Freight Lift, Sleep/Neuro 204 & OB/Nursery',
  },
  mental_ward: {
    number: 'Psych 2A/2B',
    title: 'Maternity & Seclusion Wing',
    subtitle: 'Faint Newborn Cries, Bloody Padded Walls & Observation Glass',
  },
  ward_01: {
    number: 'Ward 01',
    title: 'Ward 01 Male',
    subtitle: '8-Bed Clinical Bay & South-West Washroom',
  },
  ward_02: {
    number: 'Ward 02',
    title: 'Ward 02 Female',
    subtitle: 'Bay 7 Curtains, Suppressed Logs & 1976-Delta Echoes',
  },
  prison: {
    number: 'Detention',
    title: 'Detention Block',
    subtitle: 'Guard Control Booth, 30A Main Fuse & Heavy Inspection Torch',
  },
  autopsy: {
    number: '2F Surgery',
    title: '2F Surgery Suite (OR-1 & Room Z)',
    subtitle: 'Wired Observation Gallery · February 1978 Unauthorized Craniotomy Site',
  },
  mortuary: {
    number: 'Post-Mortem Annex',
    title: 'Sub-Level Pathology & Mortuary',
    subtitle: 'Beyond 1974 Bulkhead · Body Intake, Autopsy & Prepare, Mortuary 01 & Cold Storage (-18°C)',
  },
  basement: {
    number: 'Sub-Level B1-W',
    title: 'Boiler Plant & Dr. Thorne’s Lab',
    subtitle: 'Bricked-Up False Wall, Incinerator Alcove, Laundry & Hidden 1976-Delta Lab',
  },
  basement_service: {
    number: 'Sub-Level B1-E',
    title: 'Central Supply & Freight Annex',
    subtitle: 'Staff Freight Lift · Microfilm Vault & Double Doors Through the 1974 Sealed Wall',
  },
  third_floor: {
    number: 'Floor 3F',
    title: 'Executive Penthouse & Institutional Wing',
    subtitle: 'Supt. Thorne’s Office & Private Quarters, Boardroom, Chapel, Medical Library & Machine Room',
  },
  third_floor_quarters: {
    number: '3F West Wing',
    title: 'Resident Staff Quarters & Canteen',
    subtitle: 'Standalone Wing · On-Call Bunk Rooms 301–304, Shared Bath, Physicians’ Lounge & Mess Hall',
  },
  third_floor_solarium: {
    number: '3F East Wing',
    title: 'Medical Auditorium, OT & Pharmacy',
    subtitle: 'Standalone Wing · Tiered Lecture Amphitheater, Occupational Therapy Studio & Controlled Narcotics Vault',
  },
};

export const NOTES: NoteRecord[] = [
  {
    id: 'note_alvaro_diary_1',
    code: 'DIARY-I',
    title: 'Father Alvaro Mendez’s Diary — Elizabeth (Feb 1978)',
    author: 'Father Alvaro Mendez (Carried by PI Blake Williams)',
    date: 'February 1978',
    zone: 'first_floor',
    body: [
      'Blake—if you are reading this inside Wretchwood State Hospital, then the state records lied to your family just as Superintendent Dr. Aris Thorne lied to me in February 1978.',
      'Your 13-year-old relative Elizabeth Franklin did not wander off during a storm blackout. A repentant scrub nurse confessed to me before vanishing: Thorne cut power to the east wing himself after Elizabeth woke up mid-procedure during an unauthorized craniotomy in the 2F Surgery Suite (OR-1 / Room Z)—her scalp opened, eyes bleeding—and died on his operating table.',
      'Thorne staged her body behind the 2F Room Z observation glass until the night crew left, then brought her down the service shafts into the Basement Boiler Room and sealed her behind fresh brickwork. Find her surgical records upstairs and expose what he built over.',
    ],
    clueHighlight: 'Investigate 2F Surgery Suite (OR-1 / Room Z) & the Bricked-Up Wall in Basement Boiler Room',
  },
  {
    id: 'note_alvaro_diary_2',
    code: 'DIARY-II',
    title: 'Father Alvaro Mendez’s Diary — Beware Marbas the Deceiver',
    author: 'Father Alvaro Mendez (Margin Notes, 1979)',
    date: 'October 1979',
    zone: 'first_floor',
    body: [
      'Hear me carefully, Blake: Elizabeth’s soul is safe in heaven. Do NOT believe the small shadow that calls your name through the dark halls of Wretchwood.',
      'The demon Marbas feeds on unconfessed bloodshed and surgical cruelty. It wears Elizabeth’s mutilated child silhouette—split brow and bleeding eyes—and mimics her frightened voice to break your resolve with guilt.',
      'When I fled the hospital, I left a blessed Brass Crucifix inside Staff Lockers Room B-12 off the East Lobby Alcove, and scattered two pages of my Latin Exorcism Rite inside 2F Surgery (Room Z) and 2F Sleep / Neuro Suite 204. Recover the Crucifix and both Latin pages before confronting Marbas in the Basement Boiler Room.',
    ],
    clueHighlight: 'Staff Lockers (1F East Lobby Alcove) hold Crucifix | Gather 2 Latin Exorcism Pages (2F Room Z & Suite 204)',
  },
  {
    id: 'note_reception',
    code: 'CASE-01',
    title: 'Triage & Admissions — February 1978 Staged Blackout Log',
    author: 'Night Admission Clerk · Wretchwood State Hospital',
    date: 'Feb 14, 1978 · 02:14',
    zone: 'first_floor',
    body: [
      'Mains grid cut abruptly at 02:14 under a manual master-switch trip ordered from Dr. Aris Thorne’s executive phone. Clerks locked the glass teller windows facing the Main Waiting Hall, chained the SE Emergency Department ambulance bay doors shut from inside, and bolted out, leaving the OPD Exam Suite brass key on the admissions desk.',
      'The Auxiliary Diesel Generator sits inside the East Power & Utility Plant along with the 2F Service Elevator Override Key and the stairwell down to the Sub-Level B1-West Basement. Staff Lockers Room B-12 stands south of the Patient Elevator off the East Lobby.',
    ],
    clueHighlight: 'OPD Key in Walled Triage Room | Crucifix in East Lobby Staff Lockers | Generator & 2F Key in East Utility Plant',
  },
  {
    id: 'note_er_trauma',
    code: 'ER-78',
    title: '1F Emergency Department — Locked Exterior Ambulance Bay Order',
    author: 'Charge Nurse · SE Emergency Intake',
    date: 'Feb 14, 1978 · 02:20',
    zone: 'first_floor',
    body: [
      'Following the 02:14 blackout, Superintendent Thorne ordered heavy chain-locks welded across the SE Emergency Department ambulance doors. All incoming trauma vehicles were diverted thirty miles south to Blacklake County.',
      'At 02:35 a pediatric crash cart was wheeled out of ER Bay 2 toward the Patient Elevator bound for 2F Surgery OR-1 despite zero logged ambulance arrivals. The ER stays sealed to the outside world—no exit through the ambulance doors.',
    ],
    clueHighlight: 'Enclosed SE ER confirms ambulance diversion & secret pediatric crash cart transfer up to 2F Surgery',
  },
  {
    id: 'note_opd',
    code: 'CASE-02',
    title: 'OPD Exam Suite — Patient Transfer Slip (E. Franklin)',
    author: 'Outpatient Intake · Wretchwood State Hospital',
    date: 'Feb 12, 1978',
    zone: 'first_floor',
    body: [
      'Patient Elizabeth Franklin (Age 13) checked into Outpatient Exam Bays A & B for acute migraines; family told she was assigned to observation bedding under General Wards. Actual routing stamped "NOCTURNAL NEUROLOGY — 1F ICU / 2F OR-1 ROOM Z" in Dr. Aris Thorne’s ink.',
      'Take the Ward 01 Male Key from this intake desk to search the south-west ward for the Nurses’ Station Keycard.',
    ],
    clueHighlight: 'Ward 01 Key -> Unlock Ward 01 Male (South-West Wing)',
  },
  {
    id: 'note_ward1',
    code: 'CASE-03',
    title: 'Ward 01 Male — Maintenance & Fuses Handover',
    author: 'Orderly Shift Log · Wretchwood State Hospital',
    date: 'Feb 15, 1978',
    zone: 'ward_01',
    body: [
      'Someone pulled both the 30A Main Relay Fuse and the 20A Boiler Fuse the night Elizabeth Franklin disappeared. Pharmacy staff locked the spare 30A and 20A fuses plus the 2F Surgery OR-1 Passkey inside Medicine Storage Room 01 off the north-west cross-corridor.',
      'The Rear Doctor Foyer behind Consultation Rooms 1–4 isolates the Restricted Diagnostic & Forensic Spine (Coroner, Specimen Vault, Blood Bank & Stat Lab, Radiology/X-Ray Labs, 8-Bed ICU, and Detention Block) behind heavy steel double doors, well clear of the north-west Inpatient & Private Nursing wings. Bring the Nurses’ Station Keycard east to Nurses’ Station Records.',
    ],
    clueHighlight: 'Nurses’ Station Keycard -> Unlock Nurses’ Station Records (East Outpatient Wing)',
  },
  {
    id: 'note_nurses',
    code: 'CASE-04',
    title: 'Nurses’ Station Records — Restricted Wing Keys',
    author: 'Head Nurse · Wretchwood State Hospital',
    date: 'Records Binder',
    zone: 'first_floor',
    body: [
      'Dr. Aris Thorne instructed records staff to lock away all charts referencing "1976-Delta" and "February 1978" transfers before state inspectors arrived, and double-locked the Restricted Diagnostic & Forensic Double Doors behind Doctor Rooms 1–4.',
      'Both the Ward 02 Female Key and the Restricted Wing Key sit on the central desk. Check Ward 02 Female for the Medicine Storage Keycard so you can restore breaker power at the Rear Doctor Foyer.',
    ],
    clueHighlight: 'Ward 02 Key (East Wing) & Restricted Wing Key (Rear Doctor Foyer Forensic Doors)',
  },
  {
    id: 'note_ward2',
    code: 'CASE-05',
    title: 'Ward 02 Female — Maternity Transfers & Pharmacy Card',
    author: 'Ward 02 Nursing Desk',
    date: 'Nov 1976',
    zone: 'ward_02',
    body: [
      'Pregnant patients and distressed female admissions from Bay 7 were moved quietly upstairs to Floor 2F—between the OB/Delivery Suite, Newborn Nursery, and Sleep / Neuro Suite 204—after midnight on Dr. Thorne’s personal authority. Staff who questioned the crying heard through the vents were silenced or reassigned.',
      'The Medicine Storage Room 01 Keycard was moved here after inventory.',
    ],
    clueHighlight: 'Medicine Storage Keycard -> Unlock Medicine Storage Room 01 (North-West Cross-Corridor)',
  },
  {
    id: 'note_ward2_redacted',
    code: '1976-D1',
    title: 'Ward 02 Night Incident — Bay 7 & Stall 2 [1976-DELTA]',
    author: 'Night Shift Charge Nurse · Wretchwood State Hospital',
    date: 'Oct 1976 · Suppressed',
    zone: 'ward_02',
    body: [
      'Fourth unlogged entry at 01:40 by Superintendent Dr. Aris Thorne using his sub-master key. Privacy curtains around Bay 7 were drawn from inside; patient Elena V. ("1976-Delta") was escorted upstairs to Sleep / Neuro Suite 204 adjacent to the OB Nursery.',
      'In Ward 2 Bathrooms, the latch on Stall 2 was sheared off and bloodstained cloth recovered behind the vanity bench. Maintenance work order stamped "DENIED — DR. A. THORNE."',
    ],
    clueHighlight: 'Elena V. ("1976-Delta") escorted from Ward 02 Bay 7 to Suite 204 by Dr. Aris Thorne',
  },
  {
    id: 'note_radiology_icu',
    code: 'RAD-ICU',
    title: '1F Blood Bank, Radiology & 8-Bed ICU — Pre-Op Films & Transfer',
    author: 'Blood Bank, Radiology & ICU Charge Nurse',
    date: 'Feb 14, 1978 · 01:50',
    zone: 'forensic_wing',
    body: [
      'Crossmatch typing in the 1F Blood Bank & Stat Lab and skull films from Lead-Lined X-Ray Room B show zero tumor or operable lesion on Patient Elizabeth Franklin—only normal pediatric cranial sutures. Dr. Thorne ordered the wet films locked in the Darkroom and moved her from ICU Bed 3 straight up to the 2F Surgery Suite (OR-1).',
      'Body Intake, Autopsy, and Mortuary 01 were permanently relocated underground behind the double doors cut into the 1974 Sealed Bulkhead in Sub-Level B1-East (reached via the Forensic Airlock Freight Lift). Remember Neurology Room 3 code 4812 for the 2F Surgical Vestibule keypad.',
    ],
    clueHighlight: 'Clean 1F X-rays expose Thorne’s pretext | 2F OR-1 Keypad: 4812 | Mortuary via B1-East Freight Lift',
  },
  {
    id: 'note_guards',
    code: 'CASE-06',
    title: 'Detention Control — Blackout Lockdown & Heavy Torch',
    author: 'Night Guard Desk · Wretchwood Detention Block',
    date: 'Feb 14, 1978',
    zone: 'prison',
    body: [
      'When the power died at 02:14, guards were ordered to lock down Cells 1–8 off the North Diagnostic Spine and ignore stretchers carried to the Forensic Airlock Freight Elevator bound for the Sub-Level Post-Mortem Annex.',
      'Take the Heavy Inspection Torch [Q] from this control booth before exploring the unlit 2F Surgery Suite and the long Post-Mortem Corridor beyond B1-East.',
    ],
    clueHighlight: 'Heavy Inspection Torch [Q] -> Light dark 2F Surgery & Sub-Level Post-Mortem Corridor',
  },
  {
    id: 'note_medicine',
    code: 'CASE-07',
    title: 'Medicine Storage — Breaker Schedule, 30A Relay & 20A Fuses',
    author: 'Chief Pharmacist · Wretchwood State Hospital',
    date: 'Maintenance Slip',
    zone: 'first_floor',
    body: [
      'To unseal the Restricted Forensic & Diagnostic Double Doors behind Doctor Consultation Rooms 1–4 and power the North Radiology/ICU Spine: turn on the East Diesel Generator, install the 30A Relay Fuse in the Rear Doctor Foyer Breaker Cabinet (set Breakers to I UP · II DN · III UP), and turn the Restricted Wing Key.',
      'Doctor Room 3 (Neurology) holds the 2F Surgery / Room Z keypad code (4812) for the 2F Surgical Vestibule west of the 2F Elevator Lobby. In the separate NW Inpatient Wing, Patient Room 7 holds the Detention Block Key. Take the 2F Surgery Passkey, 30A Main Relay Fuse, and 20A Boiler Circuit Fuse from this desk.',
    ],
    clueHighlight: 'Breaker: I UP · II DN · III UP + Restricted Key -> Diagnostic Spine | 2F Surgery Keypad: 4812',
  },
  {
    id: 'note_autopsy',
    code: '1978-OR',
    title: '2F Surgery Suite (OR-1 & Room Z) — Craniotomy Death & Staging',
    author: 'Surgical Scrub Confession (Unsigned)',
    date: 'Feb 14, 1978',
    zone: 'autopsy',
    body: [
      'Inside 2F Operating Room 1, Dr. Aris Thorne began an unauthorized craniotomy on 13-year-old Elizabeth Franklin under light anesthesia. Midway through the procedure, her eyes snapped open—hemorrhaging red as her scalp lay exposed—and she died screaming on the OR table.',
      'Thorne killed the mains to stage a storm blackout, wheeled her behind the Room Z observation gallery glass so nobody could check her pulse, then ordered her body lowered to the Sub-Level B1-West Boiler Plant to be bricked behind a false masonry wall.',
      'Collect Elizabeth’s Surgical Records on this OR-1 table and the Sub-Level Mortuary 01 Key from the Room Z gallery desk before taking the Freight Lift down to B1-East and through the 1974 Sealed Bulkhead.',
    ],
    clueHighlight: 'Collect Surgical Records (OR Table) & Mortuary Key (Room Z Desk) for Post-Mortem Annex via B1-East Lift',
  },
  {
    id: 'note_alvaro_exorcism_1',
    code: 'RITE-I',
    title: 'Alvaro’s Latin Exorcism Notes — Part I (Adjuration)',
    author: 'Father Alvaro Mendez',
    date: 'Latin Rite Fragment I',
    zone: 'autopsy',
    body: [
      '"Exorcizo te, spiritus mendax Marbas, per nomen Creatoris: non es Elizabeth, cuius anima in caelo quiescit."',
      'Margin Note: Do not flinch when Marbas shows you her opened scalp or bleeding eyes across the OR-1 surgical lamp. That is the demon’s lie. Hold the Brass Crucifix high [C] and speak this first adjuration aloud once both halves of the rite are assembled.',
    ],
    clueHighlight: 'Latin Exorcism Note 1 of 2 recovered — Find Part II in 2F Sleep / Neuro Suite 204',
  },
  {
    id: 'note_mortuary',
    code: '1976-D2',
    title: 'Sub-Level Mortuary 01 — Unlogged Ash Pit & Drainage Crawlspace',
    author: 'Mortuary Attendant · Post-Mortem Annex',
    date: 'Nov 1976',
    zone: 'mortuary',
    body: [
      'No autopsy drawer at the end of the Sub-Level Post-Mortem Corridor was ever opened for "Patient 1976-Delta" (Elena V.). Dr. Thorne had her brought down the freight hoist behind the 1974 Sealed Wall, logged her death as a self-inflicted sedative overdose, and barred staff from the south-east incinerator alcove.',
      'Inspect the Sealed Incinerator Ash Pit & Drainage Crawlspace against the south-east Mortuary wall—ash seepage and small medical tags still protrude beneath the bolted grate.',
    ],
    clueHighlight: 'Inspect Sealed Incinerator Ash Pit Crawlspace (Mortuary 01) & use Cold Storage Key',
  },
  {
    id: 'note_cold_storage',
    code: 'CASE-10',
    title: 'Cold Storage (-18°C) — Facility Seal & Entrance Exit Key',
    author: 'Superintendent Dr. Aris Thorne',
    date: 'Feb 1978',
    zone: 'mortuary',
    body: [
      'Sub-Level freezer vaults (-18°C) at the far end of the Post-Mortem Corridor sealed indefinitely behind the 1974 Bulkhead doors. Retrieve the Main Entrance Exit Key from this desk—yet no investigator leaves Wretchwood cleanly without exposing both sealed graves: Elizabeth’s bricked-up B1-West Boiler Wall and Elena V.’s Mortuary Ash Pit.',
    ],
    clueHighlight: 'Main Entrance Exit Key collected — Escape requires uncovering BOTH Elizabeth (1978) & Elena V. (1976-Delta)',
  },
  {
    id: 'note_basement',
    code: 'CASE-11',
    title: 'Basement Engineering — Fresh Brickwork & Hidden Lab (B1-West)',
    author: 'Chief Stationary Engineer',
    date: 'Feb 1978',
    zone: 'basement',
    body: [
      'A masonry crew under private contract laid fresh red brick against the west Boiler Room wall between Boilers 1 and 2 on February 15, 1978—mortar still damp and reeking of bleach.',
      'Inside the maintenance alcove north-east of here, Dr. Thorne keeps a locked-off private laboratory housing his personal diary and 1976 surgical ledger. All Body Intake, Autopsy, and Mortuary 01 chambers sit separately behind the 1974 Bulkhead doors on the B1-East Freight Lift side. Install the 20A Boiler Fuse at the Pipe Spine box to light the tunnels and lab.',
    ],
    clueHighlight: 'Inspect Bricked-Up Boiler Wall (West) & Thorne’s Hidden Lab (NE) | Mortuary via B1-East Lift',
  },
  {
    id: 'note_thorne_diary',
    code: 'THORNE-I',
    title: 'Dr. Aris Thorne’s Hidden Diary — Suite 204 & 1976-Delta',
    author: 'Superintendent Dr. Aris Thorne',
    date: 'October–November 1976',
    zone: 'basement',
    body: [
      'Elena V. ("1976-Delta") threatened to tell the state board about my after-hours visits to Sleep / Neuro Suite 204 once she gave birth in the adjoining OB / Newborn Nursery wing. A scandal would have ended thirty years of clinical authority overnight.',
      'After the sedatives failed to quiet her in Ward 02 and the Nursery, I brought her down to my Basement Lab after midnight. The crude procedure tore deeper than anticipated—she bled out before I could clamp the vessel.',
      'I forged an overdose slip and moved the remains via the freight hoist through the 1974 bulkhead doors to the far end of the Post-Mortem Corridor, sealing them inside the Mortuary incinerator ash pit. Only cold concrete knows.',
    ],
    clueHighlight: 'Confirms Dr. Thorne abused Elena V. in Suite 204 & killed her in Basement Lab forced procedure',
  },
  {
    id: 'note_thorne_ledger',
    code: 'THORNE-II',
    title: 'Dr. Thorne’s 1976-Delta Surgical Ledger',
    author: 'Private Operating Ledger · Basement Lab',
    date: 'Nov 3, 1976',
    zone: 'basement',
    body: [
      'CASE ID: 1976-DELTA // PATIENT: ELENA V. (AGE 21, TRANSFERRED FROM WARD 02 BAY 7 & 2F OB/NURSERY).',
      'PROCEDURE: UNRECORDED LATE-TERM INTERVENTION — PERFORMED IN SUB-LEVEL PRIVATE LAB. OUTCOME: MASSIVE HEMORRHAGE, CARDIAC ARREST AT 02:48.',
      'DISPOSITION: CAUSE OF DEATH FALSIFIED AS BARBITURATE OVERDOSE. MATERNAL & INFANT REMAINS SEALED IN MORTUARY 01 INCINERATOR ASH PIT BEYOND THE B1-EAST BULKHEAD.',
    ],
    clueHighlight: 'Inspect Mortuary 01 Ash Pit (Post-Mortem Annex via B1-East Lift) to verify Elena V. disposal',
  },
  {
    id: 'note_2f_lobby',
    code: 'CASE-12',
    title: '2F Reception — Lift Lockout, Surgery & OB/Sleep Wings',
    author: 'Floor 2F Night Desk',
    date: 'Feb 14, 1978',
    zone: 'second_floor',
    body: [
      'Patient service lift halted at 02:14 during Dr. Thorne’s blackout. West of this reception counter sits the locked 2F Surgical Vestibule leading to OR-1 & Room Z (Keypad 4812 + Passkey).',
      'Check Central Records Archive for suppressed 1976-Delta files, inspect Sleep / Neuro-Monitoring Suite 204 next to EEG Bay 207, and check the OB / Labor & Newborn Nursery suite south of Psychiatry.',
    ],
    clueHighlight: '2F Surgical Vestibule (West) | Sleep/Neuro Suite 204 & OB Nursery (East) | Mental Ward (NW Airlock)',
  },
  {
    id: 'note_2f_records',
    code: 'CASE-13',
    title: 'Records Archive — Suppressed 1976-Delta Grievances',
    author: 'Administrative Clerk',
    date: 'Nov 1976',
    zone: 'second_floor',
    body: [
      'Every complaint filed by female patients in Ward 02 and the 2F OB / Newborn Nursery regarding nocturnal visits by Dr. Aris Thorne was reclassified as "hysterical delusion" and erased from public billing ledgers.',
      'Dr. Mercer in Office 206 confiscated the Brass Key to the Superintendent’s Executive Suite after finding anomalous EEG spikes during Thorne’s unauthorized Sleep Suite 204 sessions.',
    ],
    clueHighlight: 'Superintendent’s Suite Key -> Inside Dr. Mercer’s Office (206)',
  },
  {
    id: 'note_204_visitation',
    code: 'LOG-204',
    title: 'Sleep Suite 204 — After-Hours Visitation Log (Dr. Aris Thorne)',
    author: 'Sleep / Neuro-Monitoring Suite 204 Binder',
    date: 'Aug–Nov 1976',
    zone: 'second_floor',
    body: [
      '00:55 // SUPT. DR. A. THORNE — SLEEP / NEURO SUITE 204 // PATIENT: ELENA V. ("1976-DELTA") // POLYGRAPH DISCONNECTED, LOCKED FROM INSIDE.',
      '01:40 // SUPT. DR. A. THORNE — SLEEP SUITE 204 // ESCORTED PATIENT ELENA V. VIA SERVICE STAIRS TO SUB-LEVEL B1-WEST BASEMENT LAB. NO NURSING ESCORT PERMITTED.',
      '03:15 // ENTRY SCRUBBED — RETURN TO 2F OB NURSERY LOGS AS OVERDOSE.',
    ],
    clueHighlight: 'Suite 204 After-Hours Visitation Log verified — trace Dr. Thorne to his Basement Lab',
  },
  {
    id: 'note_ob_nursery',
    code: 'OB-76D',
    title: '2F OB Delivery & Newborn Nursery — Unclaimed Crib 4 Register',
    author: 'Obstetrics Night Nurse · Floor 2F',
    date: 'Nov 2, 1976',
    zone: 'second_floor',
    body: [
      'Crib 4 inside the glass-walled Newborn Nursery was stripped of wristbands at 03:10 under Dr. Thorne’s personal order—hours after Patient 1976-Delta (Elena V.) was wheeled from Labor & Delivery to Sleep Suite 204.',
      'Even after the nursery was shuttered in 1977, orderlies scrubbing the observation glass swore they saw an infant’s shadow hovering inside the empty bassinet bay while muffled cries drifted through the vents.',
    ],
    clueHighlight: '2F OB & Newborn Nursery links Elena V.’s 1976-Delta delivery directly to Sleep Suite 204 & B1-West Ash Pit',
  },
  {
    id: 'note_alvaro_exorcism_2',
    code: 'RITE-II',
    title: 'Alvaro’s Latin Exorcism Notes — Part II (Binding Cross)',
    author: 'Father Alvaro Mendez',
    date: 'Latin Rite Fragment II',
    zone: 'second_floor',
    body: [
      '"Crux sacra sit mihi lux: non draco sit mihi dux. Vade retro, Marbas! In nomine Patris et Filii, obmutesce et descende in abyssum."',
      'Margin Note: Both fragments of the Rite are now yours. With the Brass Crucifix from the 1F Staff Lockers, enter the Basement Boiler Room, confront the bricked-up wall, and press [C] when Marbas steps out of the dark.',
    ],
    clueHighlight: 'Complete Latin Exorcism Rite assembled! Pair with Staff Locker Crucifix in Basement Boiler Room',
  },
  {
    id: 'note_2f_psychiatry',
    code: 'CASE-14',
    title: 'Dr. Mercer’s EEG Tape — February 14 Awakening',
    author: 'Dr. A. Mercer · Chief Psychiatrist',
    date: 'Feb 14, 1978',
    zone: 'second_floor',
    body: [
      'Our EEG monitors in Bay 207 and Sleep Suite 204 spiked off the scale at 02:11—three minutes before Dr. Thorne killed the hospital mains. Someone woke up under the cranial saw across the hall in 2F Surgery OR-1. I heard a child’s scream echo straight down the West corridor.',
      'Take the Suite 203 Nursing Admin brass key from my desk—the Assistant Director’s files still hold Thorne’s 1978 blackout copy before he moved his private office and living quarters up to Floor 3F.',
    ],
    clueHighlight: 'Suite 203 Brass Key collected -> Unlock Nursing Administration (2F North) or ride lift to 3F Penthouse',
  },
  {
    id: 'note_2f_director',
    code: 'CASE-15',
    title: 'Nursing Administration (Suite 203) — 1978 Blackout Copy',
    author: 'Dr. Aris Thorne · Superintendent (Filed 2F)',
    date: 'Feb 14, 1978 · Sealed',
    zone: 'second_floor',
    body: [
      'OFFICIAL MEMORANDUM: Electrical failure reported across Wretchwood State Hospital at 02:14. Minor patient Elizabeth Franklin presumed to have wandered off grounds during evacuation; SE Emergency ambulance doors chained for containment.',
      'Assistant Director Addendum: Following the February blackout, Superintendent Thorne relocated his executive office and private quarters permanently to the crimson-walled Third Floor Penthouse above.',
    ],
    clueHighlight: 'Ascend via Patient or Freight Elevator to Floor 3F to inspect Superintendent Thorne’s Office & Quarters',
  },
  {
    id: 'note_2f_ward2b',
    code: 'CASE-16',
    title: 'Mental Ward Observation — Cries Through the Vents',
    author: 'Psychiatric Night Nurse',
    date: '1976–1978 Shift Book',
    zone: 'mental_ward',
    body: [
      'Night nurses in the Mental & Maternity Psych Wing keep hearing faint newborn cries drifting from the 2F OB Nursery through the floor grates—and twice saw the shadow of an infant reflected inside the observation glass when the hall was empty.',
      'Bloody handprints keep reappearing on the padded walls inside Seclusion Row 2B.',
    ],
    clueHighlight: '1976-Delta trauma manifests in newborn cries, glass reflections & bloody padded walls',
  },
  {
    id: 'note_mw_segregation',
    code: 'CASE-17',
    title: 'Ward 2A/2B Night Audit — Vulnerable Transfers',
    author: 'Psychiatric Night Orderly',
    date: 'Internal Carbon',
    zone: 'mental_ward',
    body: [
      'Vulnerable female patients brought from Ward 02 were held here in unsegregated cells with broken latches so Dr. Thorne’s sub-master key worked on every door after midnight.',
      'Those who struggled left bloody smears across the padded walls of Cells 2B-2 and 2B-4 before vanishing into Sleep Suite 204 or the OB Delivery hall.',
    ],
    clueHighlight: 'Padded wall smears & unsegregated locks trace Thorne’s pattern of abuse to Suite 204',
  },
  {
    id: 'note_b1e_bulkhead',
    code: 'ENG-74',
    title: 'Sub-Level Bulkhead Seal & Pathology Access Doors (No. 74-09)',
    author: 'Chief Facilities Engineer R. Halvorsen',
    date: 'October 1974',
    zone: 'basement_service',
    body: [
      'Per Superintendent Dr. Aris Thorne’s direct memorandum, the west service tunnel linking Central Supply (B1-East) to the B1-West Boiler Plant was poured solid with concrete—and a heavy steel double-door airlock was cut through the west bulkhead wall solely to reach the isolated Sub-Level Post-Mortem Corridor (Body Intake, Autopsy & Prepare, and Mortuary 01 at the far end).',
      'Supply orderlies are strictly forbidden from stepping past those bulkhead double doors into the long pathology corridor. All freight travels exclusively via the Diagnostic Spine Freight Elevator.',
    ],
    clueHighlight: 'Double doors in the 1974 Sealed Bulkhead open into the standalone Sub-Level Post-Mortem Corridor',
  },
  {
    id: 'note_b1e_manifest',
    code: 'INV-78',
    title: 'Microfilm Vault Transfer Manifest (Feb 1978)',
    author: 'Records Clerk M. DeVries',
    date: 'February 1978',
    zone: 'basement_service',
    body: [
      'Two steel banker boxes labeled "WARD 02 / OB-76-DELTA" and one unnumbered lime-sack pallet arrived on the staff freight lift after 02:00 without a receiving signature.',
      'By morning the lime sacks were gone—signed out by Thorne personally to the Utility Plant side—and the Microfilm Vault padlock had been changed twice.',
    ],
    clueHighlight: 'Unlogged February 1978 lime & OB-76-Delta transfers passed through the B1-East Freight Lift',
  },
  {
    id: 'note_inpatient_isolation',
    code: 'ISO-12',
    title: 'Negative-Pressure Isolation Chart — North Wing',
    author: 'Charge Nurse H. Lindqvist · Inpatient Care',
    date: 'February 1978',
    zone: 'inpatient_wing',
    body: [
      'Rooms 9 through 12 were quiet all evening, yet the negative-pressure alarm on the North Isolation Suite tripped twice after midnight while the airlock seal remained intact.',
      'Maintenance logged an unusual low-frequency hum carried straight up from the diagnostic wing’s east freight shaft whenever the sub-level hoist moved. Families waiting in the West Lounge were escorted out before dawn.',
    ],
    clueHighlight: 'Expanded Inpatient Wing isolation suite logged after-hours vibration from the Diagnostic Freight Lift',
  },
  {
    id: 'note_3f_supt_office',
    code: 'EXEC-301',
    title: 'Superintendent’s Executive Ledger — Penthouse Consolidation',
    author: 'Dr. Aris Thorne · Office of the Superintendent',
    date: 'March 1978',
    zone: 'third_floor',
    body: [
      'Suite 203 downstairs has been turned over to Nursing Administration. All executive correspondence, board minutes, and private residential access are hereby consolidated behind the crimson-damask Third Floor Executive Gallery.',
      'Keep the mahogany door into my private living quarters deadbolted whenever state inspectors visit—no outsider steps beyond the parlor or master bedroom.',
    ],
    clueHighlight: 'Superintendent’s Quarters Key sits on Thorne’s 3F Executive Desk -> Unlocks his Private Living Quarters',
  },
  {
    id: 'note_3f_quarters_journal',
    code: 'PENT-02',
    title: 'Private Residence Note — Late-Night Freight Lift Runs',
    author: 'Housekeeper E. Caldwell',
    date: 'Spring 1978',
    zone: 'third_floor',
    body: [
      'Dr. Thorne dismissed the live-in domestic staff in April and forbade anyone from entering the kitchenette or master bedroom after dusk. Only the heavy freight elevator behind the Service Hall still rattles up past midnight.',
      'Inside his master dresser drawer I found a small brass pharmacy tag stamped "3F EAST — NARCOTICS VAULT" beside a stack of shredded 1976 maternity receipts.',
    ],
    clueHighlight: 'Check Superintendent’s Master Bedroom dresser for the Narcotics Vault Key (3F East Auditorium Wing)',
  },
  {
    id: 'note_3f_boardroom',
    code: 'BOARD-79',
    title: 'Morbidity & Ethics Board Minutes (Special Session)',
    author: 'Wretchwood Board of Governors',
    date: 'Nov 12, 1979',
    zone: 'third_floor',
    body: [
      'Motion carried 4–1 to seal the 1978 Mortality Committee dossier and keep the 2F Observation Gallery permanently offline. Board members noted the stark contrast between the gilded Third Floor Boardroom and crumbling sub-level infrastructure.',
      'Chaplain Mendez walked out before adjournment after demanding an independent audit of the 1974 B1-East bulkhead.',
    ],
    clueHighlight: 'Boardroom confirms institutional cover-up of both 1976-Delta & 1978 OR-1 mortality files',
  },
  {
    id: 'note_3f_chapel',
    code: 'VESTRY-79',
    title: 'Hospital Chapel Vestry — Father Alvaro’s Final Prayer',
    author: 'Father Alvaro Mendez · Hospital Chaplain',
    date: 'Oct 28, 1979',
    zone: 'third_floor',
    body: [
      'I knelt before the oak altar upstairs one last time before hiding my Brass Crucifix in the 1F Staff Lockers. The noise inside this building does not come from heaven—only the dead echo of Thorne’s arrogance.',
      'If someone finally climbs to the Third Floor, pray for Elena V. and little Elizabeth Franklin, then carry the proof straight back down to daylight.',
    ],
    clueHighlight: 'Father Alvaro’s final 3F Chapel reflection links the Penthouse directly to his 1979 departure',
  },
  {
    id: 'note_3f_library',
    code: 'LIB-304',
    title: 'Medical Reference Library — Restricted Case Cross-Index',
    author: 'Medical Librarian H. Vance',
    date: 'May 1980',
    zone: 'third_floor',
    body: [
      'Vol. IV of the State Neurosurgical Monographs was checked out to OR-1 in February 1978 and returned with dried blood along the index plates. Cross-referenced cranial pressure notes match Dr. Mercer’s 2F EEG logs.',
      'Residents on call across the West Quarters corridor stopped studying here after midnight due to footsteps pacing the overhead HVAC penthouse.',
    ],
    clueHighlight: '3F Medical Library confirms unauthorized 1978 craniotomy protocol match',
  },
  {
    id: 'note_3f_machine_room',
    code: 'ELEV-3F',
    title: 'Elevator Machine Room & HVAC Penthouse Inspection',
    author: 'Chief Mechanic R. Halvorsen',
    date: 'Jan 1983',
    zone: 'third_floor',
    body: [
      'Rebuilt the traction hoist brakes on both vertical shafts: Car #2 (Patient Elevator serving 1F, 2F, and 3F) and the heavy Freight Hoist (serving B1-East, 1F, 2F Records, and 3F Service Hall).',
      'Roof access hatch behind the east Auditorium stage remains padlocked from outside per winter wind-load orders.',
    ],
    clueHighlight: 'Explains 4-level Freight shaft (B1-E · 1F · 2F · 3F) and 3-level Patient shaft (1F · 2F · 3F)',
  },
  {
    id: 'note_3f_resident_diary',
    code: 'RES-302',
    title: 'On-Call Bunk 302 — Surgical Resident’s Margin Diary',
    author: 'Dr. T. Kagawa · PGY-2 Resident',
    date: 'Feb 1978',
    zone: 'third_floor_quarters',
    body: [
      'None of the residents in Rooms 301 through 304 were paged on the night of February 14, yet the freight hoist hummed right through our shared bathroom wall at 02:30.',
      'Nursing Supervisor kept the clean linen closet locked and told us to stay inside our bunks until morning.',
    ],
    clueHighlight: 'Resident Quarters 301–304 corroborate silent 02:30 Freight Lift activity after the blackout',
  },
  {
    id: 'note_3f_supervisor',
    code: 'SUPV-3F',
    title: 'Nursing Supervisor’s Office — Night Shift Staffing Audit',
    author: 'Night Supervisor M. Gallagher',
    date: '1978–1981',
    zone: 'third_floor_quarters',
    body: [
      'Three senior floor nurses resigned within two weeks of Suite 203’s reassignment. Our Canteen coffee mess became the only quiet room left on the third floor.',
      'Anyone seeking controlled barbiturate tallies must obtain Superintendent Thorne’s private vault key from his residential quarters.',
    ],
    clueHighlight: 'Nursing Supervisor confirms Narcotics Vault tallies were kept under Thorne’s residential key',
  },
  {
    id: 'note_3f_canteen_roster',
    code: 'MESS-3F',
    title: 'Staff Canteen & Physicians’ Lounge Closure Notice',
    author: 'Hospital Dietary Services',
    date: 'Oct 1984',
    zone: 'third_floor_quarters',
    body: [
      'Kitchenette steam kettles shut down and pantry dry goods crated for state surplus transfer. Physicians’ Lounge television disconnected; leftover resident meal chits remain in the mess register.',
    ],
    clueHighlight: 'Marks final 1984 decommissioning of 3F Resident Staff Canteen & Mess',
  },
  {
    id: 'note_3f_ot_notes',
    code: 'OT-308',
    title: 'Occupational Therapy Studio — Patient Craft & Loom Log',
    author: 'OT Therapist C. Morales',
    date: 'Spring 1977',
    zone: 'third_floor_solarium',
    body: [
      'Convalescent patients from Inpatient Suites 1–4 enjoyed morning weaving and watercolor sessions in the East Wing OT Studio before attending evening lectures inside the Grand Auditorium.',
      'After 1978, Thorne sealed the auditorium stage curtains, locked the carousel projector cart, and banned daytime resident symposiums.',
    ],
    clueHighlight: 'Documents transition of 3F East Wing from bright therapy studio to locked lecture silence',
  },
  {
    id: 'note_3f_pharmacy_log',
    code: 'PHARM-3F',
    title: 'Central Compounding Dispensary — Anesthetic Deficit',
    author: 'Chief Pharmacist L. Brenner',
    date: '1976–1978',
    zone: 'third_floor_solarium',
    body: [
      'Forty vials of thiopental and succinylcholine vanished from compounding stock between October 1976 and February 1978—each signed out on unnumbered executive requisitions.',
      'Remaining Schedule II ampoules were moved behind the steel Narcotics Vault gate.',
    ],
    clueHighlight: '3F Pharmacy dispensary log ties unnumbered anesthetic requisitions to Thorne’s secret surgeries',
  },
  {
    id: 'note_3f_narcotics_vault',
    code: 'VAULT-II',
    title: 'Controlled Narcotics Vault — Schedule II Seizure Register',
    author: 'State Pharmacy Audit (Unfiled)',
    date: 'Nov 1984',
    zone: 'third_floor_solarium',
    body: [
      'Vault Seal Broken: Inventory inside the barred Narcotics Vault reveals falsified surgical anesthesia sheets cross-referenced to OR-1 (Feb 14, 1978) and OB-76-Delta sedation.',
      'Dr. Aris Thorne’s private vault key matched every discrepancy.',
    ],
    clueHighlight: 'Schedule II Narcotics Vault provides final pharmaceutical proof of Thorne’s unauthorized sedations',
  },
  {
    id: 'note_3f_solarium_letter',
    code: 'AUD-1982',
    title: 'Medical Auditorium — Unsent Lecture Hall Letter',
    author: 'Senior Fellow · East Amphitheater',
    date: 'Autumn 1982',
    zone: 'third_floor_solarium',
    body: [
      'Even with the stage footlights dead, dust motes still drift through the amphitheater tiers in front of Dr. Thorne’s old 16mm screen. Before the backstage roof stair padlock rusted shut, you could hear wind howling off the penthouse roof.',
    ],
    clueHighlight: 'Closes the narrative arc atop Wretchwood State Hospital’s 3F East Auditorium & Rooftop Stair',
  },
];

export const SAVE_STORAGE_KEY = 'wretchwood_state_hospital_save_v1';
export const SETTINGS_STORAGE_KEY = 'wretchwood_state_hospital_settings_v1';
export const DIRECTORS_PASS_STORAGE_KEY = 'wretchwood_directors_pass_v1';
export const DIRECTORS_PASS_CODE = 'paranormal';

export const DEFAULT_SETTINGS: GameSettings = {
  difficulty: 'easy',
  touchControls: 'auto',
  masterVolume: 0.85,
  mouseSensitivity: 1.0,
  vhsGrain: 0.55,
  reducedFlash: false,
  showControlsHint: true,
  rawVisuals: false,
};
