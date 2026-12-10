/* Grade 10 SOCRATES X — Mensuration. Source and checks in ch7-review.md. */
window.TriggleG10SocratesChapter7 = {
  'c10-7-example-7-1': {
    understand: {
      en: 'The drum is a cylinder with a radius of 14 cm and height of 20 cm. The curved surface is the wall of the drum. The total surface includes the two circular ends as well.',
      ta: 'பீப்பாய் 14 செ.மீ ஆரமும் 20 செ.மீ உயரமும் கொண்ட ஓர் உருளை. பீப்பாயின் பக்கச்சுவர் அதன் வளைபரப்பு. மொத்தப் புறப்பரப்பில் இரு வட்ட முனைகளின் பரப்புகளும் அடங்கும்.'
    },
    plan: {
      en: 'Picture the curved wall opened out as a rectangle. One side is the circle’s circumference and the other is the height. Add the area of each circular end to obtain the total.',
      ta: 'வளைந்த பக்கச்சுவரைப் பிரித்து விரித்தால் செவ்வகம் கிடைக்கும். அதன் ஒரு பக்கம் வட்டத்தின் சுற்றளவு, மற்றொரு பக்கம் உயரம். இரு வட்ட முனைகளின் பரப்புகளையும் சேர்த்து மொத்தப் புறப்பரப்பைப் பெறுக.'
    },
    verify: {
      en: 'The circumference is 88 cm with the textbook approximation for pi. The wall therefore covers 1760 square centimetres. The two circles each cover 616 square centimetres, giving 2992 in total.',
      ta: 'பாடநூலில் பயன்படுத்தும் பையின் தோராய மதிப்பின்படி சுற்றளவு 88 செ.மீ. எனவே பக்கச்சுவரின் பரப்பு 1760 சதுர செ.மீ. ஒவ்வொரு வட்டத்தின் பரப்பும் 616 சதுர செ.மீ. அனைத்தையும் கூட்டினால் 2992 சதுர செ.மீ.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Find the curved surface area', ta: 'வளைபரப்பைக் காணுதல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Include both ends for the total surface area', ta: 'இரு வட்ட முனைகளையும் சேர்த்து மொத்தப் புறப்பரப்பைக் காணுதல்' } }
    ]
  },
  'c10-7-example-7-2': {
    understand: {
      en: 'The surface area given is the curved wall area. The question gives the height and asks for the diameter, which is twice the radius.',
      ta: 'கொடுக்கப்பட்ட பரப்பு உருளையின் வளைபரப்பு. உயரம் தரப்பட்டுள்ளது. ஆரத்தைப் போல இருமடங்கான விட்டத்தைக் காண வேண்டும்.'
    },
    plan: {
      en: 'Divide the wall area by the height to obtain the base circumference. The circumference is pi times the diameter, so divide by pi once more.',
      ta: 'வளைபரப்பை உயரத்தால் வகுத்து அடிவட்டத்தின் சுற்றளவைக் காண்க. சுற்றளவு என்பது விட்டத்தையும் பையையும் பெருக்கிய மதிப்பு. எனவே மீண்டும் பையால் வகுக்க வேண்டும்.'
    },
    verify: {
      en: 'A diameter of 2 cm gives radius 1 cm. Multiplying the resulting circumference by 14 cm gives the stated 88 square centimetres with the textbook approximation.',
      ta: '2 செ.மீ விட்டம் எனில் ஆரம் 1 செ.மீ. பாடநூலின் பையின் தோராய மதிப்பைப் பயன்படுத்தி சுற்றளவைக் கணக்கிட்டு 14 செ.மீ உயரத்தால் பெருக்கினால் கொடுக்கப்பட்ட 88 சதுர செ.மீ கிடைக்கும்.'
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Relate wall area to diameter', ta: 'வளைபரப்புக்கும் விட்டத்திற்கும் தொடர்பு அமைத்தல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Solve for the diameter', ta: 'விட்டத்தைக் காணுதல்' } }
    ]
  },
  'c10-7-example-7-3': {
    understand: {
      en: 'The roller is 3 metres wide along its axis and has a diameter of 2.8 metres. One revolution brings the full curved wall into contact with the ground.',
      ta: 'அச்சின் திசையில் உருளையின் நீளம் 3 மீட்டர். அதன் விட்டம் 2.8 மீட்டர். ஒரு முழுச் சுற்றில் அதன் முழு வளைபரப்பும் தரையுடன் தொடுகிறது.'
    },
    plan: {
      en: 'For rolling without slipping, the roller travels one circumference per revolution. Multiply this distance by the 3-metre width and multiply the result by eight.',
      ta: 'உருளை வழுக்காமல் உருளும்போது ஒரு சுற்றில் ஒரு சுற்றளவு தொலைவை நகரும். அந்தத் தொலைவை 3 மீட்டர் நீளத்தால் பெருக்கி, கிடைக்கும் பரப்பை எட்டால் பெருக்குக.'
    },
    verify: {
      en: 'The circumference is 8.8 metres, giving a travel distance of 70.4 metres in eight revolutions. A strip of that length and width 3 metres has area 211.2 square metres.',
      ta: 'சுற்றளவு 8.8 மீட்டர். எட்டுச் சுற்றுகளில் உருளை 70.4 மீட்டர் நகர்கிறது. அந்த நீளமும் 3 மீட்டர் அகலமும் கொண்ட செவ்வகப் பகுதியின் பரப்பு 211.2 சதுர மீட்டர்.'
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Find the radius from the diameter', ta: 'விட்டத்திலிருந்து ஆரத்தைக் காணுதல்' } },
      { indexes: [1], marks: 2, title: { en: 'Calculate the area covered in one revolution', ta: 'ஒரு சுற்றில் சமன்படுத்தும் பரப்பைக் காணுதல்' } },
      { indexes: [2, 3], marks: 2, title: { en: 'Find the area covered in eight revolutions', ta: 'எட்டுச் சுற்றுகளில் சமன்படுத்தும் பரப்பைக் காணுதல்' } }
    ]
  },
  'c10-7-ex7-4-q1': {
    understand: {
      en: 'The same aluminium is reshaped from a sphere of radius 12 cm into a cylinder of radius 8 cm. This changes the surface area, while the volume of aluminium is conserved.',
      ta: '12 செ.மீ ஆரமுள்ள கோளத்திலுள்ள அதே அலுமினியம் 8 செ.மீ ஆரமுள்ள உருளையாக மாற்றப்படுகிறது. புறப்பரப்பு மாறலாம். அலுமினியத்தின் கனஅளவு மாறாது.'
    },
    plan: {
      en: 'Find the sphere volume and equate it to the cylinder’s circular base area times its unknown height. Both volumes include the same factor of pi, which cancels.',
      ta: 'கோளத்தின் கனஅளவைக் காண்க. உருளையின் அடிவட்டப் பரப்பையும் அதன் தெரியாத உயரத்தையும் பெருக்கிய மதிப்புடன் அதனைச் சமப்படுத்துக. இரு கனஅளவுகளுக்கும் பொதுவான பை காரணியை நீக்கலாம்.'
    },
    verify: {
      en: 'A cylinder 36 cm high with radius 8 cm has volume 2304 times pi in cubic centimetres. This equals four thirds of the cube of 12 times pi.',
      ta: '36 செ.மீ உயரமும் 8 செ.மீ ஆரமும் கொண்ட உருளையின் கனஅளவு 2304 மடங்கு பை கன செ.மீ. அது 12-இன் கனத்தை மூன்றில் நான்காலும் பையாலும் பெருக்கிய மதிப்பிற்குச் சமம்.'
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 2, title: { en: 'Calculate the sphere volume', ta: 'கோளத்தின் கனஅளவைக் கணக்கிடுதல்' } },
      { indexes: [1], marks: 2, title: { en: 'Equate the two volumes', ta: 'இரு கனஅளவுகளையும் சமப்படுத்துதல்' } },
      { indexes: [2], marks: 1, title: { en: 'Find the cylinder height', ta: 'உருளையின் உயரத்தைக் காணுதல்' } }
    ]
  },
  'c10-7-ex7-4-q2': {
    understand: {
      en: 'The speed in the pipe is distance per hour. The tank rise is a vertical length. To find the time, convert those measurements into a flow rate and a target volume.',
      ta: 'குழாயிலுள்ள நீரின் வேகம் என்பது ஒரு மணிநேரத்தில் அது கடக்கும் தொலைவு. தொட்டியின் நீர்மட்ட உயர்வு ஒரு செங்குத்து நீளம். நேரத்தைக் காண, இவற்றிலிருந்து ஒரு மணிக்குப் பாயும் நீரின் கனஅளவையும் தேவைப்படும் மொத்தக் கனஅளவையும் கணக்கிடுக.'
    },
    plan: {
      en: 'Convert all lengths to metres. The pipe supplies one cylindrical column of water per hour, with length equal to the speed times one hour. The required water in the tank forms a rectangular layer.',
      ta: 'எல்லா நீளங்களையும் மீட்டராக மாற்றுக. ஒரு மணிநேரத்தில் குழாய் வழியே செல்லும் நீர் ஓர் உருளை வடிவில் இருக்கும். அதன் நீளம் ஒரு மணிநேரத்தில் நீர் செல்லும் தொலைவு. தொட்டிக்குத் தேவையான நீர் ஒரு கனச்செவ்வக அடுக்காக அமையும்.'
    },
    verify: {
      en: 'In two hours the pipe supplies about 462 cubic metres. Dividing by the tank base area of 2200 square metres gives a rise of 0.21 metres, or 21 centimetres.',
      ta: 'இரண்டு மணிநேரத்தில் குழாயிலிருந்து சுமார் 462 கன மீட்டர் நீர் கிடைக்கும். அதனைத் தொட்டியின் 2200 சதுர மீட்டர் அடிப்பரப்பால் வகுத்தால் 0.21 மீட்டர், அதாவது 21 செ.மீ உயர்வு கிடைக்கும்.'
    },
    stages: [
      { indexes: [0, 1], marks: 2, title: { en: 'Convert units and find the required volume', ta: 'அலகுகளை மாற்றித் தேவையான கனஅளவைக் காணுதல்' } },
      { indexes: [2], marks: 2, title: { en: 'Compute the flow per hour', ta: 'ஒரு மணிநேரத்தில் பாயும் நீரின் கனஅளவைக் காணுதல்' } },
      { indexes: [3], marks: 1, title: { en: 'Divide volume by flow rate', ta: 'கனஅளவை நீரோட்ட வீதத்தால் வகுத்தல்' } }
    ]
  },
  'c10-7-ex7-4-q3': {
    understand: {
      en: 'The cone is full and all its water goes into a cylinder. The cylinder radius is the cone radius multiplied by the positive scale factor x.',
      ta: 'முழுவதும் நிரம்பிய கூம்பிலுள்ள நீர் உருளைக்குள் ஊற்றப்படுகிறது. உருளையின் ஆரம் என்பது கூம்பின் ஆரத்தை மிகை அளவுக்காரணி x-ஆல் பெருக்கிய மதிப்பு.'
    },
    plan: {
      en: 'Equate the full cone volume to the volume of the cylinder up to the water level. The cylinder’s base area scales as the square of its radius, so the new height depends on the square of x.',
      ta: 'கூம்பின் முழுக் கனஅளவையும் உருளையில் நீர்மட்டம் வரையுள்ள கனஅளவையும் சமப்படுத்துக. உருளையின் அடிப்பரப்பு ஆரத்தின் வர்க்கத்திற்கு நேர்விகிதத்தில் மாறும். எனவே புதிய உயரம் x-இன் வர்க்கத்தைச் சார்ந்துள்ளது.'
    },
    verify: {
      en: 'If the cylinder radius is doubled, its cross-sectional area becomes four times as large. Its water height is then one twelfth of the cone height. That is one quarter as deep as in a cylinder with the cone’s radius.',
      ta: 'உருளையின் ஆரம் இருமடங்கானால் அதன் குறுக்குவெட்டுப் பரப்பு நான்கு மடங்காகும். அப்போது நீரின் உயரம் கூம்பின் உயரத்தில் பன்னிரண்டில் ஒரு பங்கு. கூம்புக்கு நிகரான ஆரமுள்ள உருளையில் கிடைக்கும் நீர் உயரத்தில் இது நான்கில் ஒரு பங்கு.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Equate the water volumes', ta: 'நீரின் கனஅளவுகளைச் சமப்படுத்துதல்' } },
      { indexes: [1, 2], marks: 1, title: { en: 'Simplify and find the water height', ta: 'கோவையைச் சுருக்கி நீரின் உயரத்தைக் காணுதல்' } }
    ]
  },
  'c10-7-ex7-4-q4': {
    understand: {
      en: 'The solid cone and the material in the hollow sphere have equal volumes. The 10 cm measurement goes across the outside of the sphere. The diameter across the air cavity is unknown.',
      ta: 'திண்மக் கூம்பின் கனஅளவும் உள்ளீடற்ற கோளத்தின் பொருளின் கனஅளவும் சமம். 10 செ.மீ என்பது கோளத்தின் வெளிவிட்டம். உள்ளே காலியாக உள்ள பகுதியின் விட்டத்தைக் காண வேண்டும்.'
    },
    plan: {
      en: 'Halve the given diameters to get the radii. Subtract the volume of the inner sphere from the volume of the outer sphere and equate the result to the cone volume.',
      ta: 'தரப்பட்ட விட்டங்களைப் பாதியாக்கி ஆரங்களைக் காண்க. வெளிக்கோளத்தின் கனஅளவிலிருந்து உட்கோளத்தின் கனஅளவைக் கழிக்கவும். கிடைக்கும் கனஅளவைக் கூம்பின் கனஅளவுடன் சமப்படுத்துக.'
    },
    verify: {
      en: 'An internal diameter of 6 cm gives an internal radius of 3 cm, smaller than the external radius of 5 cm. The difference of the cubes of the radii is 98 cubic centimetres. Multiplying by four thirds and pi gives the original cone volume.',
      ta: 'உள்விட்டம் 6 செ.மீ எனில் உள் ஆரம் 3 செ.மீ. இது வெளி ஆரம் 5 செ.மீ-ஐ விடக் குறைவு. ஆரங்களின் கனங்களின் வேறுபாடு 98 கன செ.மீ. அதை மூன்றில் நான்காலும் பையாலும் பெருக்கினால் தொடக்கக் கூம்பின் கனஅளவு கிடைக்கும்.'
    },
    historicalMarks: 5,
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Find the cone radius and external radius', ta: 'கூம்பின் ஆரத்தையும் கோளத்தின் வெளி ஆரத்தையும் காணுதல்' } },
      { indexes: [1], marks: 2, title: { en: 'Equate the cone and shell volumes', ta: 'கூம்பு மற்றும் கோள ஓட்டின் கனஅளவுகளைச் சமப்படுத்துதல்' } },
      { indexes: [2], marks: 2, title: { en: 'Find the internal radius and diameter', ta: 'உள் ஆரத்தையும் உள்விட்டத்தையும் காணுதல்' } }
    ]
  },
  'c10-7-ex7-4-q5': {
    understand: {
      en: 'The lower tank starts full. The water transferred is the amount that fills the upper cylinder, so the difference of capacities is the amount left.',
      ta: 'கீழ்த்தொட்டி தொடக்கத்தில் முழுமையாக நிரம்பியுள்ளது. மேலுள்ள உருளையை நிரப்பத் தேவையான நீரே மாற்றப்படுகிறது. எனவே இரு கொள்ளளவுகளின் வேறுபாடு கீழ்த்தொட்டியில் எஞ்சும் நீரின் அளவு.'
    },
    plan: {
      en: 'Use a common length unit before finding the two volumes. In centimetres, multiply the three sump dimensions and calculate the upper tank volume from its circular base area and height.',
      ta: 'இரு கனஅளவுகளையும் காணுமுன் ஒரே நீள அலகைப் பயன்படுத்துக. கீழ்த்தொட்டியின் மூன்று பரிமாணங்களையும் செ.மீ-ல் மாற்றிப் பெருக்குக. மேல்தொட்டியின் அடிவட்டப் பரப்பையும் உயரத்தையும் பெருக்கி அதன் கொள்ளளவைக் காண்க.'
    },
    verify: {
      en: 'The sump holds 3000 litres and approximately 1188 litres fill the upper tank. Adding the 1812 litres left to the transferred 1188 litres returns the original capacity.',
      ta: 'கீழ்த்தொட்டியில் 3000 லிட்டர் நீர் கொள்ளும். மேல்தொட்டியை நிரப்ப ஏறக்குறைய 1188 லிட்டர் நீர் தேவை. எஞ்சிய 1812 லிட்டருடன் மாற்றப்பட்ட 1188 லிட்டரைக் கூட்டினால் தொடக்கக் கொள்ளளவு கிடைக்கும்.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Find the sump capacity', ta: 'கீழ்த்தொட்டியின் கொள்ளளவைக் காணுதல்' } },
      { indexes: [1], marks: 1, title: { en: 'Find the overhead tank capacity', ta: 'மேல்தொட்டியின் கொள்ளளவைக் காணுதல்' } },
      { indexes: [2], marks: 1, title: { en: 'Find the water left in the sump', ta: 'கீழ்த்தொட்டியில் எஞ்சிய நீரின் அளவைக் காணுதல்' } }
    ]
  },
  'c10-7-ex7-4-q6': {
    understand: {
      en: 'The hemispherical shell has an outer radius of 5 cm and a cavity of radius 3 cm. The cylinder is solid, with radius 7 cm and unknown height.',
      ta: 'அரைக்கோள ஓட்டின் வெளி ஆரம் 5 செ.மீ. அதனுள் காலியிடத்தின் ஆரம் 3 செ.மீ. திண்ம உருளையின் ஆரம் 7 செ.மீ. அதன் உயரம் தெரியாது.'
    },
    plan: {
      en: 'Subtract the inner hemisphere volume from the outer hemisphere volume. Use the hemisphere formula, which is half the sphere formula. Divide the resulting material volume by the cylinder base area.',
      ta: 'வெளி அரைக்கோளத்தின் கனஅளவிலிருந்து உள் அரைக்கோளத்தின் கனஅளவைக் கழிக்கவும். அரைக்கோளக் கனஅளவு கோளத்தின் கனஅளவில் பாதி. கிடைக்கும் பொருளின் கனஅளவை உருளையின் அடிப்பரப்பால் வகுக்கவும்.'
    },
    verify: {
      en: 'The cylinder base area is 49 times pi. A height of four thirds of a centimetre gives a volume equal to 196 times pi divided by 3, the material volume of the shell.',
      ta: 'உருளையின் அடிப்பரப்பு 49 மடங்கு பை. மூன்றில் நான்கு செ.மீ உயரத்திற்கு அதன் கனஅளவு 196 மடங்கு பையை 3-ஆல் வகுத்த மதிப்பு. இது ஓட்டிலுள்ள பொருளின் கனஅளவுக்குச் சமம்.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Find the hemispherical shell volume', ta: 'அரைக்கோள ஓட்டின் கனஅளவைக் காணுதல்' } },
      { indexes: [1, 2], marks: 1, title: { en: 'Find the cylinder height from equal volume', ta: 'சம கனஅளவைக் கொண்டு உருளை உயரத்தைக் காணுதல்' } }
    ]
  },
  'c10-7-ex7-4-q7': {
    understand: {
      en: 'The hollow cylinder has a circular hole of unknown radius. Uniform thickness means the difference between the outer radius and the inner radius is constant.',
      ta: 'உள்ளீடற்ற உருளையின் வட்டத் துளையின் ஆரம் தெரியாது. சீரான தடிமன் என்பதால் வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வேறுபாடு மாறாது.'
    },
    plan: {
      en: 'The two circular areas differ by the area of the ring of material. Multiply this area by the height and equate the result to the melted sphere volume.',
      ta: 'இரு வட்டங்களின் பரப்புகளின் வேறுபாடே வளைய வடிவப் பொருளின் பரப்பு. அதை உயரத்தால் பெருக்கிக் கிடைக்கும் கனஅளவை உருக்கப்பட்ட கோளத்தின் கனஅளவுடன் சமப்படுத்துக.'
    },
    verify: {
      en: 'A thickness of 1 cm leaves an inner radius of 4 cm. The ring area is 9 times pi and the height is 32 cm, giving a volume of 288 times pi, equal to the original sphere volume.',
      ta: 'தடிமன் 1 செ.மீ எனில் உள் ஆரம் 4 செ.மீ. வளையத்தின் பரப்பு 9 மடங்கு பை. உயரம் 32 செ.மீ என்பதால் கனஅளவு 288 மடங்கு பை. இது தொடக்கக் கோளத்தின் கனஅளவுக்குச் சமம்.'
    },
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Match the sphere and hollow-cylinder volumes', ta: 'கோளத்தின் கனஅளவையும் உள்ளீடற்ற உருளையின் கனஅளவையும் சமப்படுத்துதல்' } },
      { indexes: [2], marks: 1, title: { en: 'Find the inner radius and wall thickness', ta: 'உள் ஆரத்தையும் சுவரின் தடிமனையும் காணுதல்' } }
    ]
  },
  'c10-7-ex7-4-q8': {
    understand: {
      en: 'Both vessels have the same radius, so their circular openings have the same area. The cylinder radius is one and a half times its height.',
      ta: 'இரு பாத்திரங்களின் ஆரங்களும் சமம். எனவே வட்டத் திறப்புகளின் பரப்புகளும் சமம். உருளையின் ஆரம் அதன் உயரத்தின் ஒன்றரை மடங்கு.'
    },
    plan: {
      en: 'Express the cylinder height using the common radius, then compare the cylinder capacity to the bowl capacity. If the capacities match, all the juice fits.',
      ta: 'பொது ஆரத்தின் மூலம் உருளையின் உயரத்தை எழுதுக. பிறகு உருளையின் கொள்ளளவையும் கிண்ணத்தின் கொள்ளளவையும் ஒப்பிடுக. இரண்டும் சமம் எனில் பழச்சாறு முழுவதும் உருளையில் அடங்கும்.'
    },
    verify: {
      en: 'Dividing each capacity by the common circular area gives the same effective depth, two thirds of the radius. Thus the two vessels hold equal volumes.',
      ta: 'ஒவ்வொரு கொள்ளளவையும் பொது வட்டப் பரப்பால் வகுத்தால் ஒரே ஆழம் கிடைக்கும். அது ஆரத்தின் மூன்றில் இரு பங்கு. எனவே இரு பாத்திரங்களின் கொள்ளளவுகளும் சமம்.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Write the cylinder height in terms of the radius', ta: 'உருளையின் உயரத்தை ஆரத்தின் மூலம் எழுதுதல்' } },
      { indexes: [1, 2], marks: 1, title: { en: 'Compare capacities and find the percentage', ta: 'கொள்ளளவுகளை ஒப்பிட்டுச் சதவீதத்தைக் காணுதல்' } }
    ]
  },
  'c10-7-ex7-5-q1': {
    understand: {
      en: "The base radius is 8 cm. The 15 cm height is perpendicular to the base. The curved area uses the slant height along the side of the cone.",
      ta: "அடிப்புற ஆரம் 8 செ.மீ. 15 செ.மீ என்பது அடிப்பகுதிக்குச் செங்குத்தான உயரம். வளைபரப்பைக் காணக் கூம்பின் பக்கத்திலுள்ள சாயுயரம் தேவை."
    },
    plan: {
      en: "The radius and vertical height are the legs of a right triangle. Find its hypotenuse, then multiply by the radius and pi.",
      ta: "ஆரமும் செங்குத்து உயரமும் செங்கோண முக்கோணத்தின் இரு பக்கங்கள். அதன் கர்ணத்தைக் காண்க. பின்னர் அதை ஆரத்தாலும் பையாலும் பெருக்குக."
    },
    verify: {
      en: "The slant height 17 is larger than 15, and 8 times 17 is 136. Using 15 directly would give the incorrect option 120 times pi.",
      ta: "சாயுயரம் 17, செங்குத்து உயரம் 15-ஐ விடப் பெரியது. 8-ஐ 17-ஆல் பெருக்கினால் 136. நேரடியாக 15-ஐப் பயன்படுத்தினால் தவறான விருப்பமான 120 மடங்கு பை கிடைக்கும்."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the slant height and curved area", ta: "சாயுயரத்தையும் வளைபரப்பையும் காணுதல்" } }]
  },
  'c10-7-ex7-5-q2': {
    understand: {
      en: "The two flat circular faces meet along the join. The exterior is made up of the two curved hemispherical surfaces.",
      ta: "இரு தட்டையான வட்ட முகங்களும் இணைப்பில் சந்திக்கின்றன. இரு அரைக்கோள வளைபரப்புகளும் சேர்ந்து வெளிப்பரப்பை அமைக்கின்றன."
    },
    plan: {
      en: "Each exposed half has curved area equal to half the area of a sphere. Add the two halves. The circular faces are inside the joined solid.",
      ta: "ஒவ்வோர் அரைப்பகுதியின் வெளிப்புற வளைபரப்பும் கோளத்தின் புறப்பரப்பில் பாதி. இரு அரைப்பரப்புகளையும் கூட்டுக. வட்ட முகங்கள் இணைந்த திண்மத்தின் உள்ளே உள்ளன."
    },
    verify: {
      en: "The joined shape is itself a sphere of the same radius. Its surface area is the first option, four times pi times the squared radius.",
      ta: "இணைந்த வடிவம் அதே ஆரமுள்ள ஒரு கோளம். அதன் புறப்பரப்பு முதல் விருப்பமான ஆரத்தின் வர்க்கத்தின் நான்கு மடங்கு பை."
    },
    stages: [{ indexes: [0], marks: 1, title: { en: "Find the exposed area of the joined solid", ta: "இணைந்த திண்மத்தின் வெளிப்பரப்பைக் காணுதல்" } }]
  },
  'c10-7-ex7-5-q3': {
    understand: {
      en: "In an axial section, the 13 cm slant is the hypotenuse and the 5 cm radius is one leg. The other leg is the required height.",
      ta: "அச்சுவழி வெட்டில் 13 செ.மீ சாயுயரம் கர்ணம். 5 செ.மீ ஆரம் ஒரு பக்கம். மற்ற பக்கமே காண வேண்டிய உயரம்."
    },
    plan: {
      en: "Subtract the square of the known leg from the square of the hypotenuse. Take the positive square root because height is a length.",
      ta: "கர்ணத்தின் வர்க்கத்திலிருந்து தெரிந்த பக்கத்தின் வர்க்கத்தைக் கழிக்கவும். உயரம் ஒரு நீளம் என்பதால் மிகை வர்க்கமூலத்தை எடுக்கவும்."
    },
    verify: {
      en: "Squaring 12 and 5 and adding gives 169, which is the square of 13. The height therefore matches the first option.",
      ta: "12, 5 ஆகியவற்றை வர்க்கமாக்கிக் கூட்டினால் 169 கிடைக்கும். இது 13-இன் வர்க்கம். எனவே உயரம் முதல் விருப்பத்துடன் பொருந்துகிறது."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the perpendicular height", ta: "செங்குத்து உயரத்தைக் காணுதல்" } }]
  },
  'c10-7-ex7-5-q4': {
    understand: {
      en: "The height stays fixed. The question asks for the new cylinder's volume divided by the original volume.",
      ta: "உயரம் மாறவில்லை. புதிய உருளையின் கனஅளவைப் பழைய உருளையின் கனஅளவால் வகுத்த விகிதத்தைக் காண வேண்டும்."
    },
    plan: {
      en: "Volume is proportional to circular base area at fixed height. Halving the radius multiplies that area by one quarter.",
      ta: "உயரம் மாறாதபோது கனஅளவு வட்ட அடிப்பரப்புக்கு நேர்விகிதத்தில் இருக்கும். ஆரத்தைப் பாதியாக்கினால் அடிப்பரப்பு நான்கில் ஒரு பங்காகும்."
    },
    verify: {
      en: "As a check, a radius of 2 gives a base area of four times pi. The halved radius gives an area of pi. The smaller-to-larger ratio is 1 to 4.",
      ta: "சரிபார்க்க, ஆரம் 2 எனில் அடிப்பரப்பு நான்கு மடங்கு பை. பாதி ஆரத்திற்குப் பரப்பு பை. சிறிய பரப்புக்கும் பெரிய பரப்புக்கும் விகிதம் 1 : 4."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Compare the two cylinder volumes", ta: "இரு உருளைகளின் கனஅளவுகளை ஒப்பிடுதல்" } }]
  },
  'c10-7-ex7-5-q5': {
    understand: {
      en: "The radius is one third of the height. Total surface area includes the curved wall and the two circular ends.",
      ta: "ஆரம் உயரத்தின் மூன்றில் ஒரு பங்கு. மொத்தப் புறப்பரப்பில் வளைந்த பக்கமும் இரு வட்ட முனைகளும் அடங்கும்."
    },
    plan: {
      en: "Express the wall area and both end areas using the height. They each contain the square of the height and can be added directly.",
      ta: "வளைபரப்பையும் இரு முனைகளின் பரப்புகளையும் உயரத்தின் மூலம் எழுதுக. எல்லாவற்றிலும் உயரத்தின் வர்க்கம் இருப்பதால் கூட்டலாம்."
    },
    verify: {
      en: "For height 3 and radius 1, the wall area is six times pi and both ends contribute twice pi. The third option also gives eight times pi for this height.",
      ta: "உயரம் 3, ஆரம் 1 எனில் வளைபரப்பு ஆறு மடங்கு பை, இரு முனைகளின் பரப்பு இரு மடங்கு பை. இந்த உயரத்திற்கான மூன்றாவது விருப்பமும் எட்டு மடங்கு பை தருகிறது."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Substitute the radius in the total area formula", ta: "மொத்தப் பரப்புச் சூத்திரத்தில் ஆரத்தைப் பிரதியிடுதல்" } }]
  },
  'c10-7-ex7-5-q6': {
    understand: {
      en: "The width here is the wall thickness. It is the difference of the two radii, while 14 cm is their sum.",
      ta: "இங்கு அகலம் என்பது சுவரின் தடிமன். அது இரு ஆரங்களின் வேறுபாடு. 14 செ.மீ என்பது அவற்றின் கூட்டுத்தொகை."
    },
    plan: {
      en: "The ring area uses the difference of radius squares. Factor that difference into the given sum and difference, and multiply by the height.",
      ta: "வளையப் பரப்புக்கு ஆரங்களின் வர்க்க வேறுபாடு தேவை. அதைத் தரப்பட்ட ஆரங்களின் கூட்டுத்தொகை, வேறுபாடு ஆகியவற்றின் பெருக்கலாக எழுதுக. உயரத்தால் பெருக்குக."
    },
    verify: {
      en: "The sum and difference give radii 9 and 5. Their squares differ by 56. With height 20, the coefficient of pi is 1120.",
      ta: "கூட்டுத்தொகையும் வேறுபாடும் ஆரங்கள் 9, 5 எனத் தருகின்றன. அவற்றின் வர்க்க வேறுபாடு 56. உயரம் 20 எனில் பையின் கெழு 1120."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the volume of the cylindrical wall", ta: "உருளைச் சுவரில் உள்ள பொருளின் கனஅளவைக் காணுதல்" } }]
  },
  'c10-7-ex7-5-q7': {
    understand: {
      en: "The base radius changes by a factor of three and the height by a factor of two. We need the factor for the volume.",
      ta: "அடிப்புற ஆரம் மும்மடங்காகவும் உயரம் இருமடங்காகவும் மாறுகின்றன. கனஅளவு எத்தனை மடங்காகிறது எனக் காண வேண்டும்."
    },
    plan: {
      en: "The circular base area is proportional to radius squared, so its factor is nine. The cone volume is one third of base area times height, and the one third stays fixed.",
      ta: "வட்ட அடிப்பரப்பு ஆர வர்க்கத்திற்கு நேர்விகிதத்தில் இருப்பதால் ஒன்பது மடங்காகும். கூம்பின் கனஅளவு அடிப்பரப்பையும் உயரத்தையும் பெருக்கியதில் மூன்றில் ஒரு பங்கு. அந்தப் பங்கு மாறாது."
    },
    verify: {
      en: "The area factor of nine and length factor of two give eighteen. Multiplying only three and two would ignore the square of the radius.",
      ta: "பரப்புக்கான ஒன்பது மடங்கையும் நீளத்திற்கான இரண்டு மடங்கையும் பெருக்கினால் பதினெட்டு. மூன்றையும் இரண்டையும் மட்டும் பெருக்குவது ஆரத்தின் வர்க்கத்தைக் கணக்கில் கொள்ளாது."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Combine the radius and height factors", ta: "ஆரம், உயரம் மாறுவதற்கான காரணிகளை இணைத்தல்" } }]
  },
  'c10-7-ex7-5-q8': {
    understand: {
      en: "The hemisphere has one curved surface and one flat circular base. The question asks for the coefficient of radius squared in their total.",
      ta: "அரைக்கோளத்திற்கு ஒரு வளைபரப்பும் ஒரு தட்டையான வட்ட அடிப்பகுதியும் உள்ளன. அவற்றின் மொத்தப் பரப்பில் ஆர வர்க்கத்தின் கெழுவைக் காண வேண்டும்."
    },
    plan: {
      en: "The curved area is half the surface area of a sphere, and the base is one circle. Add the two contributions before dividing by the squared radius.",
      ta: "வளைபரப்பு கோளத்தின் புறப்பரப்பில் பாதி. அடிப்பகுதி ஒரு வட்டம். இரு பரப்புகளையும் கூட்டியபின் ஆரத்தின் வர்க்கத்தால் வகுக்கவும்."
    },
    verify: {
      en: "A unit-radius hemisphere has two times pi in curved area and pi in base area. The total equals the third option, three times pi.",
      ta: "ஆரம் ஒரு அலகுள்ள அரைக்கோளத்தின் வளைபரப்பு இரு மடங்கு பை, அடிப்பரப்பு பை. மொத்தம் மூன்றாவது விருப்பமான மூன்று மடங்கு பை."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Include the circular base in total area", ta: "மொத்தப் பரப்பில் வட்ட அடிப்பகுதியைச் சேர்த்தல்" } }]
  },
  'c10-7-ex7-5-q9': {
    understand: {
      en: "The material from a sphere is used for a cone with the same positive radius. The cone's height is unknown.",
      ta: "கோளத்தின் பொருள் அதே மிகை ஆரமுள்ள கூம்பாக மாற்றப்படுகிறது. கூம்பின் உயரம் தெரியாது."
    },
    plan: {
      en: "Use conservation of material volume. Because both formulas contain the same factor involving pi and radius squared, cancel it to isolate the height.",
      ta: "பொருளின் கனஅளவு மாறாது. இரு சூத்திரங்களிலும் பையும் ஆர வர்க்கமும் உள்ள பொதுக்காரணியை நீக்கி உயரத்தைத் தனியே பெறுக."
    },
    verify: {
      en: "A height of four times the radius gives the cone the same volume as the sphere. For radius 3 cm, both formulas then give 36 times pi cubic centimetres.",
      ta: "ஆரத்தின் நான்கு மடங்கு உயரம் எனில் கூம்புக்கும் கோளத்திற்கும் கனஅளவுகள் சமம். ஆரம் 3 செ.மீ எனில் இரு சூத்திரங்களும் 36 மடங்கு பை கன செ.மீ தருகின்றன."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Equate volumes and find the cone height", ta: "கனஅளவுகளைச் சமப்படுத்திக் கூம்பின் உயரத்தைக் காணுதல்" } }]
  },
  'c10-7-ex7-5-q10': {
    understand: {
      en: "The frustum has radii 20 cm and 8 cm. Its height of 16 cm is the perpendicular distance between the parallel ends.",
      ta: "இடைக்கண்டத்தின் ஆரங்கள் 20 செ.மீ, 8 செ.மீ. 16 செ.மீ உயரம் என்பது இணையான இரு முனைகளுக்கு இடையிலான செங்குத்துத் தொலைவு."
    },
    plan: {
      en: "Use the frustum formula. The sum in brackets contains the two squared radii and their product. Multiply that sum by the height and pi divided by three.",
      ta: "இடைக்கண்டக் கனஅளவுச் சூத்திரத்தைப் பயன்படுத்துக. அடைப்புக்குறிக்குள் இரு ஆரங்களின் வர்க்கங்களும் அவற்றின் பெருக்கற்பலனும் உள்ளன. அந்தக் கூட்டுத்தொகையை உயரத்தாலும் பையில் மூன்றில் ஒரு பங்காலும் பெருக்குக."
    },
    verify: {
      en: "The three terms are 400, 160 and 64, which sum to 624. Sixteen times 624 divided by three is 3328.",
      ta: "மூன்று உறுப்புகள் 400, 160, 64. அவற்றின் கூட்டுத்தொகை 624. 624-ஐ 16-ஆல் பெருக்கி 3-ஆல் வகுத்தால் 3328."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the volume between the circular ends", ta: "இரு வட்ட முனைகளுக்கு இடைப்பட்ட கனஅளவைக் காணுதல்" } }]
  },
  'c10-7-ex7-5-q11': {
    understand: {
      en: "A shuttlecock has a rounded tip and a skirt that flares away from the tip. The question asks which pair of ideal shapes models these parts.",
      ta: "இறகுப்பந்தில் வளைந்த முனையும் அந்த முனையிலிருந்து அகன்று செல்லும் இறகுப் பகுதியும் உள்ளன. இப்பகுதிகளுக்கு ஏற்ற இரு வடிவங்களைக் காண வேண்டும்."
    },
    plan: {
      en: "Match the rounded half-ball tip to a hemisphere. The skirt widens between two circular ends of different sizes, so it models a frustum of a cone.",
      ta: "வளைந்த அரைப்பந்து முனை ஓர் அரைக்கோளம். இறகுப் பகுதி வெவ்வேறு அளவுள்ள இரு வட்ட முனைகளுக்கு இடையில் அகல்கிறது. எனவே அது கூம்பின் இடைக்கண்டம்."
    },
    verify: {
      en: "The narrow end of the skirt has a nonzero radius where it joins the tip. It is therefore cut short of the vertex, which distinguishes the frustum from a complete cone.",
      ta: "இறகுப் பகுதியின் குறுகிய முனை வளைந்த முனையுடன் சேருமிடத்தில் ஆரம் பூச்சியமல்ல. ஆகவே அது கூம்பின் உச்சிவரை நீளவில்லை. இதுவே இடைக்கண்டத்தை முழுக் கூம்பிலிருந்து வேறுபடுத்துகிறது."
    },
    stages: [{ indexes: [0], marks: 1, title: { en: "Identify the two solid shapes", ta: "இரு திண்ம வடிவங்களைக் கண்டறிதல்" } }]
  },
  'c10-7-ex7-5-q12': {
    understand: {
      en: "One sphere forms eight identical smaller spheres. The ratio requested is the original radius to one smaller radius.",
      ta: "ஒரு கோளம் எட்டு சமமான சிறிய கோளங்களாக மாற்றப்படுகிறது. தொடக்க ஆரத்திற்கும் ஒரு சிறிய கோளத்தின் ஆரத்திற்கும் உள்ள விகிதத்தைக் காண வேண்டும்."
    },
    plan: {
      en: "The volume of a sphere is proportional to the cube of its radius. Set the large sphere volume equal to eight small volumes and take the cube root of the resulting ratio.",
      ta: "கோளத்தின் கனஅளவு ஆரத்தின் கனத்திற்கு நேர்விகிதத்தில் உள்ளது. பெரிய கோளத்தின் கனஅளவை எட்டு சிறிய கோளங்களின் கனஅளவுக்குச் சமப்படுத்தி, கிடைக்கும் விகிதத்தின் கனமூலத்தை எடுக்கவும்."
    },
    verify: {
      en: "If the large radius is twice the small radius, its cubed radius is eight times the small one's. This matches the eight smaller balls.",
      ta: "பெரிய ஆரம் சிறிய ஆரத்தின் இருமடங்கு எனில் அதன் கனம் சிறிய ஆரத்தின் கனத்தைப் போல எட்டு மடங்கு. அது எட்டு சிறிய பந்துகளுடன் பொருந்துகிறது."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Relate the radii by conservation of volume", ta: "கனஅளவு மாறாமையால் ஆரங்களின் தொடர்பைக் காணுதல்" } }]
  },
  'c10-7-ex7-5-q13': {
    understand: {
      en: "The log allows at most 2 cm across its circular base and 5 cm along its height. The sphere must fit in both directions.",
      ta: "மர உருளையின் வட்ட அடிப்பகுதியின் விட்டம் 2 செ.மீ, உயரம் 5 செ.மீ. கோளம் இரு திசைகளிலும் பொருந்த வேண்டும்."
    },
    plan: {
      en: "Use the smaller dimension as the maximum sphere diameter. Then halve it and substitute that radius into the sphere volume formula.",
      ta: "குறைந்த பரிமாணத்தை அதிகபட்ச கோள விட்டமாக எடுத்துக்கொள்க. அதை பாதியாக்கிப் பெறும் ஆரத்தைக் கோளக் கனஅளவுச் சூத்திரத்தில் பிரதியிடுக."
    },
    verify: {
      en: "A centred sphere of radius 1 cm fits because its 2 cm diameter is within the 5 cm height. A larger sphere would exceed the base diameter.",
      ta: "1 செ.மீ ஆரமுள்ள கோளத்தை நடுவில் வைத்தால் பொருந்தும். அதன் 2 செ.மீ விட்டம் 5 செ.மீ உயரத்திற்குள் அடங்கும். பெரிய கோளம் அடிவட்ட விட்டத்தை மீறிவிடும்."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Find the limiting diameter and sphere volume", ta: "அதிகபட்ச விட்டத்தையும் கோளத்தின் கனஅளவையும் காணுதல்" } }]
  },
  'c10-7-ex7-5-q14': {
    understand: {
      en: "The frustum is what remains after a smaller cone is removed from the top. Its smaller base circle is the base of the removed cone.",
      ta: "மேலிருந்து ஒரு சிறிய கூம்பை நீக்கும்போது எஞ்சுவது இடைக்கண்டம். அதன் சிறிய அடிவட்டமே நீக்கப்பட்ட கூம்பின் அடிவட்டம்."
    },
    plan: {
      en: "Subtract the frustum height from the original height to find the removed cone's height. The two cones share the vertex and sides, so the radii are in their height ratio.",
      ta: "தொடக்கக் கூம்பின் உயரத்திலிருந்து இடைக்கண்ட உயரத்தைக் கழித்து நீக்கப்பட்ட கூம்பின் உயரத்தைக் காண்க. இரு கூம்புகளுக்கும் உச்சியும் பக்கங்களும் பொதுவானவை. எனவே ஆரங்களின் விகிதம் உயரங்களின் விகிதத்திற்குச் சமம்."
    },
    verify: {
      en: "A frustum occupying half the original height leaves a top cone of half the height. The half-size axial triangle has half the original base radius.",
      ta: "இடைக்கண்டம் தொடக்க உயரத்தில் பாதி என்பதால் மீதமுள்ள மேல்கூம்புக்கும் பாதி உயரமே உள்ளது. பாதி அளவான அச்சுவழி முக்கோணத்தின் அடி ஆரமும் தொடக்க ஆரத்தில் பாதி."
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: "Compare radii using similar triangles", ta: "வடிவொத்த முக்கோணங்களால் ஆரங்களை ஒப்பிடுதல்" } }]
  },
  'c10-7-ex7-5-q15': {
    understand: {
      en: "All three solids share the same radius. The sphere's height equals its diameter, so the common height is twice the radius.",
      ta: "மூன்று திண்மங்களுக்கும் ஒரே ஆரம். கோளத்தின் உயரம் அதன் விட்டம் என்பதால் பொதுவான உயரம் ஆரத்தின் இருமடங்கு."
    },
    plan: {
      en: "Write the cylinder, cone and sphere volumes using the one radius. Cancel their common volume factor in the ratio.",
      ta: "ஒரே ஆரத்தைக் கொண்டு உருளை, கூம்பு, கோளம் ஆகியவற்றின் கனஅளவுகளை எழுதுக. விகிதத்தில் அவற்றின் பொதுக் கனஅளவுக் காரணியை நீக்குக."
    },
    verify: {
      en: "The cone has one third of the cylinder volume. The sphere has two thirds of the cylinder volume. Expressed in units of the cone volume, the three volumes are 3, 1 and 2.",
      ta: "கூம்பின் கனஅளவு உருளையின் கனஅளவில் மூன்றில் ஒரு பங்கு. கோளத்தின் கனஅளவு உருளையின் கனஅளவில் மூன்றில் இரு பங்கு. கூம்பின் கனஅளவை அலகாக எடுத்தால் மூன்று கனஅளவுகள் முறையே 3, 1, 2."
    },
    historicalMarks: 1,
    stages: [{ indexes: [0, 1, 2], marks: 1, title: { en: "Find the volume ratio in the given order", ta: "கொடுக்கப்பட்ட வரிசையில் கனஅளவு விகிதத்தைக் காணுதல்" } }]
  }
};
