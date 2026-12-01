export type Specimen = { id: string; name: string; caption: string; art: string; variant: number };
export type Drawer = { id: string; title: string; objects: Specimen[]; oddmentId: string; rule: string; curatorNote: string; difficulty: string; reasonChips: string[]; fairnessNote: string };
export const drawers: Drawer[] = [
  {
    "id": "drawer-01",
    "title": "Night Clerk's Tray",
    "objects": [
      {
        "id": "s0",
        "name": "Brass washer",
        "caption": "Found in the Alder collection.",
        "art": "d01",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Glass bead",
        "caption": "Recorded by a collector in Alder.",
        "art": "d01",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Ivory ring",
        "caption": "Acquired at the Alder fair.",
        "art": "d01",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Copper seal",
        "caption": "Kept in a cabinet at Alder.",
        "art": "d01",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Scarlet token",
        "caption": "A gift from Alder House.",
        "art": "d01-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Green pendant",
        "caption": "Catalogued during a visit to Alder.",
        "art": "d01",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five have an open centre; one is filled through.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-02",
    "title": "After the Bell",
    "objects": [
      {
        "id": "s0",
        "name": "Tea cup",
        "caption": "Recorded by a collector in Beacon.",
        "art": "d02",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Blue bowl",
        "caption": "Found in the Beacon collection.",
        "art": "d02-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Measuring cup",
        "caption": "Acquired at the Beacon fair.",
        "art": "d02",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Travel mug",
        "caption": "Kept in a cabinet at Beacon.",
        "art": "d02",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Tiny jug",
        "caption": "Catalogued during a visit to Beacon.",
        "art": "d02",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Workshop dipper",
        "caption": "A gift from Beacon House.",
        "art": "d02",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five have a loop handle; one has none.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-03",
    "title": "The Counting House",
    "objects": [
      {
        "id": "s0",
        "name": "Harbor parcel",
        "caption": "Acquired at the Cedar fair.",
        "art": "d03",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Mill parcel",
        "caption": "Kept in a cabinet at Cedar.",
        "art": "d03",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Night post",
        "caption": "Catalogued during a visit to Cedar.",
        "art": "d03",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "River parcel",
        "caption": "A gift from Cedar House.",
        "art": "d03",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Vermilion parcel",
        "caption": "Recorded by a collector in Cedar.",
        "art": "d03-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Attic parcel",
        "caption": "Found in the Cedar collection.",
        "art": "d03",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five wrappers have three bands; one has two.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-04",
    "title": "Steeple Lot",
    "objects": [
      {
        "id": "s0",
        "name": "Brass finial",
        "caption": "Kept in a cabinet at Dover.",
        "art": "d04",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Dome stopper",
        "caption": "Acquired at the Dover fair.",
        "art": "d04-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Red marker",
        "caption": "Catalogued during a visit to Dover.",
        "art": "d04",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Blue pennant",
        "caption": "A gift from Dover House.",
        "art": "d04",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Green marker",
        "caption": "Found in the Dover collection.",
        "art": "d04",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Ochre finial",
        "caption": "Recorded by a collector in Dover.",
        "art": "d04",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five silhouettes come to a point; one is rounded.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-05",
    "title": "Twin Marks",
    "objects": [
      {
        "id": "s0",
        "name": "Blue tessera",
        "caption": "Catalogued during a visit to Elms.",
        "art": "d05",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Red tessera",
        "caption": "A gift from Elms House.",
        "art": "d05",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Cream tessera",
        "caption": "Found in the Elms collection.",
        "art": "d05",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Green tessera",
        "caption": "Recorded by a collector in Elms.",
        "art": "d05",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Museum tessera",
        "caption": "Kept in a cabinet at Elms.",
        "art": "d05-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Gold tessera",
        "caption": "Acquired at the Elms fair.",
        "art": "d05",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five tiles carry two dots; one carries a single dot.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-06",
    "title": "Hook and Line",
    "objects": [
      {
        "id": "s0",
        "name": "Blue luggage tag",
        "caption": "A gift from Fallow House.",
        "art": "d06",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Loose label",
        "caption": "Catalogued during a visit to Fallow.",
        "art": "d06-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Red luggage tag",
        "caption": "Found in the Fallow collection.",
        "art": "d06",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Cream ticket",
        "caption": "Recorded by a collector in Fallow.",
        "art": "d06",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Green tag",
        "caption": "Acquired at the Fallow fair.",
        "art": "d06",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Gold tag",
        "caption": "Kept in a cabinet at Fallow.",
        "art": "d06",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five tags have a hanging loop; one has none.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-07",
    "title": "The Mending Basket",
    "objects": [
      {
        "id": "s0",
        "name": "Blue patch",
        "caption": "Found in the Grove collection.",
        "art": "d07",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Red patch",
        "caption": "Recorded by a collector in Grove.",
        "art": "d07",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Cream patch",
        "caption": "Acquired at the Grove fair.",
        "art": "d07",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Green patch",
        "caption": "Kept in a cabinet at Grove.",
        "art": "d07",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Mender's swatch",
        "caption": "A gift from Grove House.",
        "art": "d07-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Gold patch",
        "caption": "Catalogued during a visit to Grove.",
        "art": "d07",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five patches have a stitched edge; one is raw.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-08",
    "title": "Stoppered Shelf",
    "objects": [
      {
        "id": "s0",
        "name": "Blue bottle",
        "caption": "Recorded by a collector in Haven.",
        "art": "d08",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Apothecary flask",
        "caption": "Found in the Haven collection.",
        "art": "d08-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Red bottle",
        "caption": "Acquired at the Haven fair.",
        "art": "d08",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Cream bottle",
        "caption": "Kept in a cabinet at Haven.",
        "art": "d08",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Green bottle",
        "caption": "Catalogued during a visit to Haven.",
        "art": "d08",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Gold bottle",
        "caption": "A gift from Haven House.",
        "art": "d08",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five vessels are capped; one is open.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-09",
    "title": "Late Correspondence",
    "objects": [
      {
        "id": "s0",
        "name": "Blue note",
        "caption": "Acquired at the Ivydale fair.",
        "art": "d09",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Red note",
        "caption": "Kept in a cabinet at Ivydale.",
        "art": "d09",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Cream note",
        "caption": "Catalogued during a visit to Ivydale.",
        "art": "d09",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Green note",
        "caption": "A gift from Ivydale House.",
        "art": "d09",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Visiting card",
        "caption": "Recorded by a collector in Ivydale.",
        "art": "d09-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Gold note",
        "caption": "Found in the Ivydale collection.",
        "art": "d09",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five papers have a folded corner; one lies flat.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-10",
    "title": "Dock Counters",
    "objects": [
      {
        "id": "s0",
        "name": "Blue token",
        "caption": "Kept in a cabinet at Juniper.",
        "art": "d10",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Harbor counter",
        "caption": "Acquired at the Juniper fair.",
        "art": "d10-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Red token",
        "caption": "Catalogued during a visit to Juniper.",
        "art": "d10",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Cream token",
        "caption": "A gift from Juniper House.",
        "art": "d10",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Green token",
        "caption": "Found in the Juniper collection.",
        "art": "d10",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Gold token",
        "caption": "Recorded by a collector in Juniper.",
        "art": "d10",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five tokens have a top notch; one has a smooth edge.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-11",
    "title": "The Even Table",
    "objects": [
      {
        "id": "s0",
        "name": "Oak stool",
        "caption": "Catalogued during a visit to Kestrel.",
        "art": "d11",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Workshop stool",
        "caption": "A gift from Kestrel House.",
        "art": "d11",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Kitchen stool",
        "caption": "Found in the Kestrel collection.",
        "art": "d11",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Pantry stool",
        "caption": "Recorded by a collector in Kestrel.",
        "art": "d11",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Milking stool",
        "caption": "Kept in a cabinet at Kestrel.",
        "art": "d11-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Garden stool",
        "caption": "Acquired at the Kestrel fair.",
        "art": "d11",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five seats have four legs; one has three.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-12",
    "title": "Moonlight Collection",
    "objects": [
      {
        "id": "s0",
        "name": "Silver crescent",
        "caption": "A gift from Linden House.",
        "art": "d12",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Lunar plate",
        "caption": "Catalogued during a visit to Linden.",
        "art": "d12-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Brass crescent",
        "caption": "Found in the Linden collection.",
        "art": "d12",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Ivory crescent",
        "caption": "Recorded by a collector in Linden.",
        "art": "d12",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Copper crescent",
        "caption": "Acquired at the Linden fair.",
        "art": "d12",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Green crescent",
        "caption": "Kept in a cabinet at Linden.",
        "art": "d12",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five ornaments are crescents; one is a full disc.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-13",
    "title": "The Curio Box",
    "objects": [
      {
        "id": "s0",
        "name": "Tin lid",
        "caption": "Found in the Marsh collection.",
        "art": "d13",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Brass lid",
        "caption": "Recorded by a collector in Marsh.",
        "art": "d13",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Copper lid",
        "caption": "Acquired at the Marsh fair.",
        "art": "d13",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Enamel lid",
        "caption": "Kept in a cabinet at Marsh.",
        "art": "d13",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Harbor lid",
        "caption": "A gift from Marsh House.",
        "art": "d13-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Painted lid",
        "caption": "Catalogued during a visit to Marsh.",
        "art": "d13",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five lids are marked with a spiral; one with concentric rings.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-14",
    "title": "Casement Seats",
    "objects": [
      {
        "id": "s0",
        "name": "Red cottage",
        "caption": "Recorded by a collector in Norwood.",
        "art": "d14",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Keeper’s cottage",
        "caption": "Found in the Norwood collection.",
        "art": "d14-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Blue cottage",
        "caption": "Acquired at the Norwood fair.",
        "art": "d14",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Green cottage",
        "caption": "Kept in a cabinet at Norwood.",
        "art": "d14",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Cream cottage",
        "caption": "Catalogued during a visit to Norwood.",
        "art": "d14",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Ochre cottage",
        "caption": "A gift from Norwood House.",
        "art": "d14",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five houses have a square window; one has a round window.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-15",
    "title": "The Raised Cover",
    "objects": [
      {
        "id": "s0",
        "name": "Hat box",
        "caption": "Acquired at the Orchard fair.",
        "art": "d15",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Tea chest",
        "caption": "Kept in a cabinet at Orchard.",
        "art": "d15",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Spice box",
        "caption": "Catalogued during a visit to Orchard.",
        "art": "d15",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Letter box",
        "caption": "A gift from Orchard House.",
        "art": "d15",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Carved casket",
        "caption": "Recorded by a collector in Orchard.",
        "art": "d15-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Needle box",
        "caption": "Found in the Orchard collection.",
        "art": "d15",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five boxes sit with the lid ajar; one is shut flush.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-16",
    "title": "Compass Drawer",
    "objects": [
      {
        "id": "s0",
        "name": "Pocket compass",
        "caption": "Kept in a cabinet at Pine.",
        "art": "d16",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Survey compass",
        "caption": "Acquired at the Pine fair.",
        "art": "d16-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "March compass",
        "caption": "Catalogued during a visit to Pine.",
        "art": "d16",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Brass compass",
        "caption": "A gift from Pine House.",
        "art": "d16",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Field compass",
        "caption": "Found in the Pine collection.",
        "art": "d16",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Cabin compass",
        "caption": "Recorded by a collector in Pine.",
        "art": "d16",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five needles point up; one points down.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-17",
    "title": "The Linked Chain",
    "objects": [
      {
        "id": "s0",
        "name": "Iron chain",
        "caption": "Catalogued during a visit to Quarry.",
        "art": "d17",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Brass chain",
        "caption": "A gift from Quarry House.",
        "art": "d17",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Garden chain",
        "caption": "Found in the Quarry collection.",
        "art": "d17",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Dock chain",
        "caption": "Recorded by a collector in Quarry.",
        "art": "d17",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Curator’s chain",
        "caption": "Kept in a cabinet at Quarry.",
        "art": "d17-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Jewelry chain",
        "caption": "Acquired at the Quarry fair.",
        "art": "d17",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five chains have three links; one has two.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-18",
    "title": "Shadow Garden",
    "objects": [
      {
        "id": "s0",
        "name": "Field daisy",
        "caption": "A gift from Rosewood House.",
        "art": "d18",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Herbarium bloom",
        "caption": "Catalogued during a visit to Rosewood.",
        "art": "d18-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Window daisy",
        "caption": "Found in the Rosewood collection.",
        "art": "d18",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Pressed daisy",
        "caption": "Recorded by a collector in Rosewood.",
        "art": "d18",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Enamel daisy",
        "caption": "Acquired at the Rosewood fair.",
        "art": "d18",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Stencil daisy",
        "caption": "Kept in a cabinet at Rosewood.",
        "art": "d18",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five flowers have five petals; one has four.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-19",
    "title": "The Keyring",
    "objects": [
      {
        "id": "s0",
        "name": "Door key",
        "caption": "Found in the Stone collection.",
        "art": "d19",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Chest key",
        "caption": "Recorded by a collector in Stone.",
        "art": "d19",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Gate key",
        "caption": "Acquired at the Stone fair.",
        "art": "d19",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Cabinet key",
        "caption": "Kept in a cabinet at Stone.",
        "art": "d19",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Warded key",
        "caption": "A gift from Stone House.",
        "art": "d19-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Clock key",
        "caption": "Catalogued during a visit to Stone.",
        "art": "d19",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five keys have two teeth; one has three.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-20",
    "title": "Lantern Row",
    "objects": [
      {
        "id": "s0",
        "name": "Harbor lantern",
        "caption": "Recorded by a collector in Thistle.",
        "art": "d20",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Watch lantern",
        "caption": "Found in the Thistle collection.",
        "art": "d20-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Porch lantern",
        "caption": "Acquired at the Thistle fair.",
        "art": "d20",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Camp lantern",
        "caption": "Kept in a cabinet at Thistle.",
        "art": "d20",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Hall lantern",
        "caption": "Catalogued during a visit to Thistle.",
        "art": "d20",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Ship lantern",
        "caption": "A gift from Thistle House.",
        "art": "d20",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five lanterns are lit; one is dark.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-21",
    "title": "The Bookbinding",
    "objects": [
      {
        "id": "s0",
        "name": "Red octavo",
        "caption": "Acquired at the Upland fair.",
        "art": "d21",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Blue octavo",
        "caption": "Kept in a cabinet at Upland.",
        "art": "d21",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Green octavo",
        "caption": "Catalogued during a visit to Upland.",
        "art": "d21",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Cream octavo",
        "caption": "A gift from Upland House.",
        "art": "d21",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Library octavo",
        "caption": "Recorded by a collector in Upland.",
        "art": "d21-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Gilt octavo",
        "caption": "Found in the Upland collection.",
        "art": "d21",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five books show a ribbon bookmark; one does not.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-22",
    "title": "Clockmaker's Bench",
    "objects": [
      {
        "id": "s0",
        "name": "Mantel timepiece",
        "caption": "Kept in a cabinet at Vale.",
        "art": "d22",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Station timepiece",
        "caption": "Acquired at the Vale fair.",
        "art": "d22-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Shop timepiece",
        "caption": "Catalogued during a visit to Vale.",
        "art": "d22",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Travel timepiece",
        "caption": "A gift from Vale House.",
        "art": "d22",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Tower face",
        "caption": "Found in the Vale collection.",
        "art": "d22",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Kitchen timepiece",
        "caption": "Recorded by a collector in Vale.",
        "art": "d22",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five clock faces read about three o'clock; one reads twelve.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-23",
    "title": "The Bird Shelf",
    "objects": [
      {
        "id": "s0",
        "name": "Swallow pin",
        "caption": "Catalogued during a visit to Willow.",
        "art": "d23",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Swift pin",
        "caption": "A gift from Willow House.",
        "art": "d23",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Tern pin",
        "caption": "Found in the Willow collection.",
        "art": "d23",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Martin pin",
        "caption": "Recorded by a collector in Willow.",
        "art": "d23",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Curator’s pin",
        "caption": "Kept in a cabinet at Willow.",
        "art": "d23-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Kite pin",
        "caption": "Acquired at the Willow fair.",
        "art": "d23",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five birds have a forked tail; one has a fan tail.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-24",
    "title": "Sailcloth Day",
    "objects": [
      {
        "id": "s0",
        "name": "Fishing smack",
        "caption": "A gift from Yew House.",
        "art": "d24",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Ketch model",
        "caption": "Catalogued during a visit to Yew.",
        "art": "d24-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "River punt-sail",
        "caption": "Found in the Yew collection.",
        "art": "d24",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Harbor dinghy",
        "caption": "Recorded by a collector in Yew.",
        "art": "d24",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Lake sail",
        "caption": "Acquired at the Yew fair.",
        "art": "d24",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Coastal skiff",
        "caption": "Kept in a cabinet at Yew.",
        "art": "d24",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five boats have one mast; one has two.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-25",
    "title": "The Button Box",
    "objects": [
      {
        "id": "s0",
        "name": "Coat button",
        "caption": "Found in the Ash collection.",
        "art": "d25",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Cuff button",
        "caption": "Recorded by a collector in Ash.",
        "art": "d25",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Horn button",
        "caption": "Acquired at the Ash fair.",
        "art": "d25",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Brass button",
        "caption": "Kept in a cabinet at Ash.",
        "art": "d25",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Collector’s button",
        "caption": "A gift from Ash House.",
        "art": "d25-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Cloth button",
        "caption": "Catalogued during a visit to Ash.",
        "art": "d25",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five buttons have four holes; one has two.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-26",
    "title": "Weathered Signs",
    "objects": [
      {
        "id": "s0",
        "name": "Road arrow",
        "caption": "Recorded by a collector in Birch.",
        "art": "d26",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Westward marker",
        "caption": "Found in the Birch collection.",
        "art": "d26-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Trail arrow",
        "caption": "Acquired at the Birch fair.",
        "art": "d26",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Shop arrow",
        "caption": "Kept in a cabinet at Birch.",
        "art": "d26",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Dock arrow",
        "caption": "Catalogued during a visit to Birch.",
        "art": "d26",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Hall arrow",
        "caption": "A gift from Birch House.",
        "art": "d26",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five arrows point to the right; one points left.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-27",
    "title": "The Ink Set",
    "objects": [
      {
        "id": "s0",
        "name": "Dip pen",
        "caption": "Acquired at the Clover fair.",
        "art": "d27",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Mapping pen",
        "caption": "Kept in a cabinet at Clover.",
        "art": "d27",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Letter pen",
        "caption": "Catalogued during a visit to Clover.",
        "art": "d27",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Clerk's pen",
        "caption": "A gift from Clover House.",
        "art": "d27",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Ink sable",
        "caption": "Recorded by a collector in Clover.",
        "art": "d27-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Travel pen",
        "caption": "Found in the Clover collection.",
        "art": "d27",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five implements end in a nib; one is a brush.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-28",
    "title": "Lattice Window",
    "objects": [
      {
        "id": "s0",
        "name": "North pane",
        "caption": "Kept in a cabinet at Dale.",
        "art": "d28",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Clear pane",
        "caption": "Acquired at the Dale fair.",
        "art": "d28-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "South pane",
        "caption": "Catalogued during a visit to Dale.",
        "art": "d28",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "East pane",
        "caption": "A gift from Dale House.",
        "art": "d28",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "West pane",
        "caption": "Found in the Dale collection.",
        "art": "d28",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Yard pane",
        "caption": "Recorded by a collector in Dale.",
        "art": "d28",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five frames have a crossing bar; one is empty.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-29",
    "title": "The Honeycomb",
    "objects": [
      {
        "id": "s0",
        "name": "Comb cell",
        "caption": "Catalogued during a visit to Elmwood.",
        "art": "d29",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Wax cell",
        "caption": "A gift from Elmwood House.",
        "art": "d29",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Garden cell",
        "caption": "Found in the Elmwood collection.",
        "art": "d29",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Hive cell",
        "caption": "Recorded by a collector in Elmwood.",
        "art": "d29",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Museum cell",
        "caption": "Kept in a cabinet at Elmwood.",
        "art": "d29-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Press cell",
        "caption": "Acquired at the Elmwood fair.",
        "art": "d29",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five cells are hexagons; one is a pentagon.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-30",
    "title": "Stacked Dishes",
    "objects": [
      {
        "id": "s0",
        "name": "Cream stack",
        "caption": "A gift from Fern House.",
        "art": "d30",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Curator’s stack",
        "caption": "Catalogued during a visit to Fern.",
        "art": "d30-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Blue stack",
        "caption": "Found in the Fern collection.",
        "art": "d30",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Green stack",
        "caption": "Recorded by a collector in Fern.",
        "art": "d30",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Ochre stack",
        "caption": "Acquired at the Fern fair.",
        "art": "d30",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Grey stack",
        "caption": "Kept in a cabinet at Fern.",
        "art": "d30",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five stacks have three plates; one has two.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-31",
    "title": "The Ribbon Drawer",
    "objects": [
      {
        "id": "s0",
        "name": "Gift ribbon",
        "caption": "Found in the Glen collection.",
        "art": "d31",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Hat ribbon",
        "caption": "Recorded by a collector in Glen.",
        "art": "d31",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Parcel ribbon",
        "caption": "Acquired at the Glen fair.",
        "art": "d31",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Hair ribbon",
        "caption": "Kept in a cabinet at Glen.",
        "art": "d31",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Traveler’s tie",
        "caption": "A gift from Glen House.",
        "art": "d31-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Prize ribbon",
        "caption": "Catalogued during a visit to Glen.",
        "art": "d31",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five ribbons are tied in a bow; one is a loose knot.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-32",
    "title": "Umbrella Stand",
    "objects": [
      {
        "id": "s0",
        "name": "Black umbrella",
        "caption": "Recorded by a collector in Heather.",
        "art": "d32",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Market parasol",
        "caption": "Found in the Heather collection.",
        "art": "d32-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Navy umbrella",
        "caption": "Acquired at the Heather fair.",
        "art": "d32",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Green umbrella",
        "caption": "Kept in a cabinet at Heather.",
        "art": "d32",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Tan umbrella",
        "caption": "Catalogued during a visit to Heather.",
        "art": "d32",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Red umbrella",
        "caption": "A gift from Heather House.",
        "art": "d32",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five umbrellas are closed; one is open.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-33",
    "title": "The Candleboard",
    "objects": [
      {
        "id": "s0",
        "name": "Taper",
        "caption": "Acquired at the Isle fair.",
        "art": "d33",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Dinner candle",
        "caption": "Kept in a cabinet at Isle.",
        "art": "d33",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Votive",
        "caption": "Catalogued during a visit to Isle.",
        "art": "d33",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Pillar",
        "caption": "A gift from Isle House.",
        "art": "d33",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Evening remnant",
        "caption": "Recorded by a collector in Isle.",
        "art": "d33-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Travel candle",
        "caption": "Found in the Isle collection.",
        "art": "d33",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five candles show a flame; one is snuffed.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-34",
    "title": "The Fence Lot",
    "objects": [
      {
        "id": "s0",
        "name": "Garden picket",
        "caption": "Kept in a cabinet at Kingfisher.",
        "art": "d34",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Carpenter's sample",
        "caption": "Acquired at the Kingfisher fair.",
        "art": "d34-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Lane picket",
        "caption": "Catalogued during a visit to Kingfisher.",
        "art": "d34",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Yard picket",
        "caption": "A gift from Kingfisher House.",
        "art": "d34",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Orchard picket",
        "caption": "Found in the Kingfisher collection.",
        "art": "d34",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Porch picket",
        "caption": "Recorded by a collector in Kingfisher.",
        "art": "d34",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five pickets come to a point; one has a flat top.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-35",
    "title": "Star Cabinet",
    "objects": [
      {
        "id": "s0",
        "name": "Brass star",
        "caption": "Catalogued during a visit to Lowland.",
        "art": "d35",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Tin star",
        "caption": "A gift from Lowland House.",
        "art": "d35",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Enamel star",
        "caption": "Found in the Lowland collection.",
        "art": "d35",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Paper star",
        "caption": "Recorded by a collector in Lowland.",
        "art": "d35",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Evening badge",
        "caption": "Kept in a cabinet at Lowland.",
        "art": "d35-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Gilt star",
        "caption": "Acquired at the Lowland fair.",
        "art": "d35",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five stars have five points; one has six.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-36",
    "title": "The Wheelwright",
    "objects": [
      {
        "id": "s0",
        "name": "Cart wheel",
        "caption": "A gift from Meadow House.",
        "art": "d36",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Workshop model",
        "caption": "Catalogued during a visit to Meadow.",
        "art": "d36-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Barrow wheel",
        "caption": "Found in the Meadow collection.",
        "art": "d36",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Mill wheel-model",
        "caption": "Recorded by a collector in Meadow.",
        "art": "d36",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Wagon wheel",
        "caption": "Acquired at the Meadow fair.",
        "art": "d36",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Toy wheel",
        "caption": "Kept in a cabinet at Meadow.",
        "art": "d36",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five wheels have six spokes; one has four.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-37",
    "title": "Rain Barrel",
    "objects": [
      {
        "id": "s0",
        "name": "Cider barrel",
        "caption": "Found in the Newport collection.",
        "art": "d37",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Rain barrel",
        "caption": "Recorded by a collector in Newport.",
        "art": "d37",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Vinegar barrel",
        "caption": "Acquired at the Newport fair.",
        "art": "d37",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Water barrel",
        "caption": "Kept in a cabinet at Newport.",
        "art": "d37",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Cellar barrel",
        "caption": "A gift from Newport House.",
        "art": "d37-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Ale barrel",
        "caption": "Catalogued during a visit to Newport.",
        "art": "d37",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five barrels have a spigot; one has none.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-38",
    "title": "The Spectacles",
    "objects": [
      {
        "id": "s0",
        "name": "Reading glasses",
        "caption": "Recorded by a collector in Oak.",
        "art": "d38",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Collector's glass",
        "caption": "Found in the Oak collection.",
        "art": "d38-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Sun glasses",
        "caption": "Acquired at the Oak fair.",
        "art": "d38",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Gold spectacles",
        "caption": "Kept in a cabinet at Oak.",
        "art": "d38",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Wire spectacles",
        "caption": "Catalogued during a visit to Oak.",
        "art": "d38",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Folding spectacles",
        "caption": "A gift from Oak House.",
        "art": "d38",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five are pairs of round lenses; one is a single monocle.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-39",
    "title": "Chimney Row",
    "objects": [
      {
        "id": "s0",
        "name": "Cottage chimney",
        "caption": "Acquired at the Primrose fair.",
        "art": "d39",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Mill chimney",
        "caption": "Kept in a cabinet at Primrose.",
        "art": "d39",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Lodge chimney",
        "caption": "Catalogued during a visit to Primrose.",
        "art": "d39",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Bakehouse chimney",
        "caption": "A gift from Primrose House.",
        "art": "d39",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Winter flue",
        "caption": "Recorded by a collector in Primrose.",
        "art": "d39-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Cabin chimney",
        "caption": "Found in the Primrose collection.",
        "art": "d39",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five chimneys show a wisp of smoke; one is idle.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-40",
    "title": "The Anchor Locker",
    "objects": [
      {
        "id": "s0",
        "name": "Ship's anchor",
        "caption": "Kept in a cabinet at Raven.",
        "art": "d40",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Salvage iron",
        "caption": "Acquired at the Raven fair.",
        "art": "d40-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Boat anchor",
        "caption": "Catalogued during a visit to Raven.",
        "art": "d40",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Kedge",
        "caption": "A gift from Raven House.",
        "art": "d40",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Harbor anchor",
        "caption": "Found in the Raven collection.",
        "art": "d40",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Model anchor",
        "caption": "Recorded by a collector in Raven.",
        "art": "d40",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five are classic two-fluke anchors; one is a four-hook grapnel.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-41",
    "title": "Leaf Press",
    "objects": [
      {
        "id": "s0",
        "name": "Holly leaf",
        "caption": "Catalogued during a visit to Saffron.",
        "art": "d41",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Nettle leaf",
        "caption": "A gift from Saffron House.",
        "art": "d41",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Rose leaf",
        "caption": "Found in the Saffron collection.",
        "art": "d41",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Hawthorn leaf",
        "caption": "Recorded by a collector in Saffron.",
        "art": "d41",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Magnolia leaf",
        "caption": "Kept in a cabinet at Saffron.",
        "art": "d41-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Maple leaf",
        "caption": "Acquired at the Saffron fair.",
        "art": "d41",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five leaves have serrated edges; one has a smooth edge.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-42",
    "title": "The Gaming Cup",
    "objects": [
      {
        "id": "s0",
        "name": "Bone die",
        "caption": "A gift from Tamar House.",
        "art": "d42",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Game counter",
        "caption": "Catalogued during a visit to Tamar.",
        "art": "d42-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Wooden die",
        "caption": "Found in the Tamar collection.",
        "art": "d42",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Ivory die",
        "caption": "Recorded by a collector in Tamar.",
        "art": "d42",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Clay die",
        "caption": "Acquired at the Tamar fair.",
        "art": "d42",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Painted die",
        "caption": "Kept in a cabinet at Tamar.",
        "art": "d42",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five dice show five pips; one shows four.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-43",
    "title": "Ladder Day",
    "objects": [
      {
        "id": "s0",
        "name": "Orchard ladder",
        "caption": "Found in the Umber collection.",
        "art": "d43",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Loft ladder",
        "caption": "Recorded by a collector in Umber.",
        "art": "d43",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Dock ladder",
        "caption": "Acquired at the Umber fair.",
        "art": "d43",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Studio ladder",
        "caption": "Kept in a cabinet at Umber.",
        "art": "d43",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Painter’s ladder",
        "caption": "A gift from Umber House.",
        "art": "d43-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Garden ladder",
        "caption": "Catalogued during a visit to Umber.",
        "art": "d43",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five ladders have five rungs; one has four.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-44",
    "title": "The Coat Fittings",
    "objects": [
      {
        "id": "s0",
        "name": "Hall hook",
        "caption": "Recorded by a collector in Violet.",
        "art": "d44",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Foundry fitting",
        "caption": "Found in the Violet collection.",
        "art": "d44-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Kitchen hook",
        "caption": "Acquired at the Violet fair.",
        "art": "d44",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Porch hook",
        "caption": "Kept in a cabinet at Violet.",
        "art": "d44",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Shop hook",
        "caption": "Catalogued during a visit to Violet.",
        "art": "d44",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Cabin hook",
        "caption": "A gift from Violet House.",
        "art": "d44",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five hooks curve to the left; one curves to the right.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-45",
    "title": "Locked Cabinet",
    "objects": [
      {
        "id": "s0",
        "name": "Iron padlock",
        "caption": "Acquired at the Westmere fair.",
        "art": "d45",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Brass padlock",
        "caption": "Kept in a cabinet at Westmere.",
        "art": "d45",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Gate padlock",
        "caption": "Catalogued during a visit to Westmere.",
        "art": "d45",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Chest padlock",
        "caption": "A gift from Westmere House.",
        "art": "d45",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Traveler's lock",
        "caption": "Recorded by a collector in Westmere.",
        "art": "d45-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Travel padlock",
        "caption": "Found in the Westmere collection.",
        "art": "d45",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five padlocks are closed; one has an open shackle.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-46",
    "title": "The Music Stand",
    "objects": [
      {
        "id": "s0",
        "name": "Treble clipping",
        "caption": "Kept in a cabinet at York.",
        "art": "d46",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Music clipping",
        "caption": "Acquired at the York fair.",
        "art": "d46-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Practice slip",
        "caption": "Catalogued during a visit to York.",
        "art": "d46",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Choir slip",
        "caption": "A gift from York House.",
        "art": "d46",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Organ slip",
        "caption": "Found in the York collection.",
        "art": "d46",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Lesson slip",
        "caption": "Recorded by a collector in York.",
        "art": "d46",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five notes have a flag; one is a whole note.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-47",
    "title": "Footprint Tray",
    "objects": [
      {
        "id": "s0",
        "name": "Clay print",
        "caption": "Catalogued during a visit to Zephyr.",
        "art": "d47",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Ink print",
        "caption": "A gift from Zephyr House.",
        "art": "d47",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Plaster print",
        "caption": "Found in the Zephyr collection.",
        "art": "d47",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Mud print",
        "caption": "Recorded by a collector in Zephyr.",
        "art": "d47",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Field impression",
        "caption": "Kept in a cabinet at Zephyr.",
        "art": "d47-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Chalk print",
        "caption": "Acquired at the Zephyr fair.",
        "art": "d47",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five prints show five toes; one shows four.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-48",
    "title": "The Thermometer",
    "objects": [
      {
        "id": "s0",
        "name": "Garden thermometer",
        "caption": "A gift from Amberley House.",
        "art": "d48",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Glass instrument",
        "caption": "Catalogued during a visit to Amberley.",
        "art": "d48-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Porch thermometer",
        "caption": "Found in the Amberley collection.",
        "art": "d48",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Clinic thermometer",
        "caption": "Recorded by a collector in Amberley.",
        "art": "d48",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Kitchen thermometer",
        "caption": "Acquired at the Amberley fair.",
        "art": "d48",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Desk thermometer",
        "caption": "Kept in a cabinet at Amberley.",
        "art": "d48",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five have a bulb at the bottom; one is a straight tube.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-49",
    "title": "Window Boxes",
    "objects": [
      {
        "id": "s0",
        "name": "Red house",
        "caption": "Found in the Bramble collection.",
        "art": "d49",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Blue house",
        "caption": "Recorded by a collector in Bramble.",
        "art": "d49",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Green house",
        "caption": "Acquired at the Bramble fair.",
        "art": "d49",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Cream house",
        "caption": "Kept in a cabinet at Bramble.",
        "art": "d49",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Keeper's house",
        "caption": "A gift from Bramble House.",
        "art": "d49-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Ochre house",
        "caption": "Catalogued during a visit to Bramble.",
        "art": "d49",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five cottages have the door on the left; one has it on the right.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-50",
    "title": "The Saucer Board",
    "objects": [
      {
        "id": "s0",
        "name": "Breakfast cup",
        "caption": "Recorded by a collector in Cairn.",
        "art": "d50",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Porcelain cup",
        "caption": "Found in the Cairn collection.",
        "art": "d50-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Tea cup",
        "caption": "Acquired at the Cairn fair.",
        "art": "d50",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Coffee cup",
        "caption": "Kept in a cabinet at Cairn.",
        "art": "d50",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Enamel cup",
        "caption": "Catalogued during a visit to Cairn.",
        "art": "d50",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Gilt cup",
        "caption": "A gift from Cairn House.",
        "art": "d50",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five pieces rest on saucers; one stands alone.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-51",
    "title": "Pinecone Shelf",
    "objects": [
      {
        "id": "s0",
        "name": "Forest cone",
        "caption": "Acquired at the Dunlin fair.",
        "art": "d51",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Path cone",
        "caption": "Kept in a cabinet at Dunlin.",
        "art": "d51",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Shelf cone",
        "caption": "Catalogued during a visit to Dunlin.",
        "art": "d51",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Study cone",
        "caption": "A gift from Dunlin House.",
        "art": "d51",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Woodland specimen",
        "caption": "Recorded by a collector in Dunlin.",
        "art": "d51-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Porch cone",
        "caption": "Found in the Dunlin collection.",
        "art": "d51",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five cones are closed; one is open and flared.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-52",
    "title": "The Hall Mirror",
    "objects": [
      {
        "id": "s0",
        "name": "Gilt frame",
        "caption": "Kept in a cabinet at Elder.",
        "art": "d52",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Collector’s glass",
        "caption": "Acquired at the Elder fair.",
        "art": "d52-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Silver frame",
        "caption": "Catalogued during a visit to Elder.",
        "art": "d52",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Walnut frame",
        "caption": "A gift from Elder House.",
        "art": "d52",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Painted frame",
        "caption": "Found in the Elder collection.",
        "art": "d52",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Tiny frame",
        "caption": "Recorded by a collector in Elder.",
        "art": "d52",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five mirrors are oval; one is rectangular.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-53",
    "title": "Shoe Last",
    "objects": [
      {
        "id": "s0",
        "name": "Walking shoe",
        "caption": "Catalogued during a visit to Foxglove.",
        "art": "d53",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Work shoe",
        "caption": "A gift from Foxglove House.",
        "art": "d53",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Dancing shoe",
        "caption": "Found in the Foxglove collection.",
        "art": "d53",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Boot",
        "caption": "Recorded by a collector in Foxglove.",
        "art": "d53",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Traveler's shoe",
        "caption": "Kept in a cabinet at Foxglove.",
        "art": "d53-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Slipper",
        "caption": "Acquired at the Foxglove fair.",
        "art": "d53",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five shoes face left; one faces right.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-54",
    "title": "The Weathercocks",
    "objects": [
      {
        "id": "s0",
        "name": "Roof cock",
        "caption": "A gift from Greystone House.",
        "art": "d54",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Weather vane",
        "caption": "Catalogued during a visit to Greystone.",
        "art": "d54-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Barn cock",
        "caption": "Found in the Greystone collection.",
        "art": "d54",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Chapel cock",
        "caption": "Recorded by a collector in Greystone.",
        "art": "d54",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Tower cock",
        "caption": "Acquired at the Greystone fair.",
        "art": "d54",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Gate cock",
        "caption": "Kept in a cabinet at Greystone.",
        "art": "d54",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five vanes point to the right; one points left.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-55",
    "title": "Stamp Corner",
    "objects": [
      {
        "id": "s0",
        "name": "Penny stamp",
        "caption": "Found in the Hazel collection.",
        "art": "d55",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Ship stamp",
        "caption": "Recorded by a collector in Hazel.",
        "art": "d55",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Bird stamp",
        "caption": "Acquired at the Hazel fair.",
        "art": "d55",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Map stamp",
        "caption": "Kept in a cabinet at Hazel.",
        "art": "d55",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Postal specimen",
        "caption": "A gift from Hazel House.",
        "art": "d55-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Crest stamp",
        "caption": "Catalogued during a visit to Hazel.",
        "art": "d55",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five stamps have a perforated edge; one is cut straight.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-56",
    "title": "The Fish Hook",
    "objects": [
      {
        "id": "s0",
        "name": "Trout hook",
        "caption": "Recorded by a collector in Ingle.",
        "art": "d56",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Angler's tackle",
        "caption": "Found in the Ingle collection.",
        "art": "d56-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "River hook",
        "caption": "Acquired at the Ingle fair.",
        "art": "d56",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Fly hook",
        "caption": "Kept in a cabinet at Ingle.",
        "art": "d56",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Bait hook",
        "caption": "Catalogued during a visit to Ingle.",
        "art": "d56",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Spare hook",
        "caption": "A gift from Ingle House.",
        "art": "d56",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five hooks have a barb; one is a plain curve.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-57",
    "title": "Bridge Lot",
    "objects": [
      {
        "id": "s0",
        "name": "Stone arch",
        "caption": "Acquired at the Jasper fair.",
        "art": "d57",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Brick arch",
        "caption": "Kept in a cabinet at Jasper.",
        "art": "d57",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Garden arch",
        "caption": "Catalogued during a visit to Jasper.",
        "art": "d57",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Canal arch",
        "caption": "A gift from Jasper House.",
        "art": "d57",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Timber crossing",
        "caption": "Recorded by a collector in Jasper.",
        "art": "d57-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Rail arch",
        "caption": "Found in the Jasper collection.",
        "art": "d57",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five spans are arched; one is a straight beam.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-58",
    "title": "The Hourglass",
    "objects": [
      {
        "id": "s0",
        "name": "Desk glass",
        "caption": "Kept in a cabinet at Kirk.",
        "art": "d58",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Collector’s glass",
        "caption": "Acquired at the Kirk fair.",
        "art": "d58-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Travel glass",
        "caption": "Catalogued during a visit to Kirk.",
        "art": "d58",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Ship's glass",
        "caption": "A gift from Kirk House.",
        "art": "d58",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Study glass",
        "caption": "Found in the Kirk collection.",
        "art": "d58",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "Kitchen glass",
        "caption": "Recorded by a collector in Kirk.",
        "art": "d58",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five glasses have sand in the upper bulb; one has all sand below.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Medium",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-59",
    "title": "Quilt Patchwork",
    "objects": [
      {
        "id": "s0",
        "name": "Red quilt",
        "caption": "Catalogued during a visit to Lark.",
        "art": "d59",
        "variant": 0
      },
      {
        "id": "s1",
        "name": "Blue quilt",
        "caption": "A gift from Lark House.",
        "art": "d59",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Green quilt",
        "caption": "Found in the Lark collection.",
        "art": "d59",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Cream quilt",
        "caption": "Recorded by a collector in Lark.",
        "art": "d59",
        "variant": 3
      },
      {
        "id": "odd",
        "name": "Sampler quilt",
        "caption": "Kept in a cabinet at Lark.",
        "art": "d59-odd",
        "variant": 5
      },
      {
        "id": "s4",
        "name": "Ochre quilt",
        "caption": "Acquired at the Lark fair.",
        "art": "d59",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five blocks have a diamond in the centre; one has a square.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Hard",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  },
  {
    "id": "drawer-60",
    "title": "The Bell Row",
    "objects": [
      {
        "id": "s0",
        "name": "Chapel bell",
        "caption": "A gift from Moss House.",
        "art": "d60",
        "variant": 0
      },
      {
        "id": "odd",
        "name": "Foundry bell",
        "caption": "Catalogued during a visit to Moss.",
        "art": "d60-odd",
        "variant": 5
      },
      {
        "id": "s1",
        "name": "Door bell",
        "caption": "Found in the Moss collection.",
        "art": "d60",
        "variant": 1
      },
      {
        "id": "s2",
        "name": "Cow bell",
        "caption": "Recorded by a collector in Moss.",
        "art": "d60",
        "variant": 2
      },
      {
        "id": "s3",
        "name": "Ship's bell",
        "caption": "Acquired at the Moss fair.",
        "art": "d60",
        "variant": 3
      },
      {
        "id": "s4",
        "name": "School bell",
        "caption": "Kept in a cabinet at Moss.",
        "art": "d60",
        "variant": 4
      }
    ],
    "oddmentId": "odd",
    "rule": "Five bells show a clapper inside; one is empty.",
    "curatorNote": "Look closely at the illustrated details.",
    "difficulty": "Easy",
    "reasonChips": [
      "Its shape",
      "A missing part",
      "A different count",
      "How it sits",
      "Something else"
    ],
    "fairnessNote": "The distinguishing detail is visible in each illustration."
  }
];
export function validDay(day: string): boolean { return /^\d{4}-\d{2}-\d{2}$/.test(day) && !Number.isNaN(Date.parse(day+'T00:00:00Z')) && new Date(day+'T00:00:00Z').toISOString().slice(0,10) === day; }
export function utcToday(): string { return new Date().toISOString().slice(0,10); }
export function previousDay(day: string): string { return new Date(Date.parse(day+'T00:00:00Z')-86400000).toISOString().slice(0,10); }
export function drawerForDay(day: string): Drawer { const n = Math.floor((Date.parse(day+'T00:00:00Z')-Date.parse('2026-12-01T00:00:00Z'))/86400000); return drawers[((n % drawers.length)+drawers.length)%drawers.length]!; }
