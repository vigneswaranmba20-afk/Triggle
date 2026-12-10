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
  },
  'c10-7-ex7-1-q1': {
    understand: { en: "The ratio compares radius with height. Both dimensions have the same unknown positive scale.", ta: "விகிதம் ஆரத்தையும் உயரத்தையும் ஒப்பிடுகிறது. இரு அளவுகளுக்கும் ஒரே நேர்ம அளவுக்காரணி உள்ளது." },
    plan: { en: "Write the dimensions as five and seven times a common factor. Use the cylinder wall area to obtain the square of that factor and choose the positive root.", ta: "அளவுகளை ஒரே காரணியின் ஐந்து மற்றும் ஏழு மடங்காக எழுதுக. உருளையின் வளைபரப்பைப் பயன்படுத்திக் காரணியின் வர்க்கத்தைக் கண்டு நேர்ம வர்க்கமூலத்தை எடுக்கவும்." },
    verify: { en: "The ratio 25:35 reduces to 5:7. Using π as 22/7, the circumference is 1100/7 cm, and multiplying by 35 gives 5500 square centimetres.", ta: "25:35 என்ற விகிதம் 5:7 ஆகச் சுருங்குகிறது. π-க்கு 22/7 எடுத்தால் சுற்றளவு 1100/7 செ.மீ. அதை 35-ஆல் பெருக்கினால் 5500 சதுர செ.மீ கிடைக்கும்." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Represent the dimensions with a common factor.", "ta": "பொதுக் காரணியால் அளவுகளைக் குறிக்கவும்."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 2}]
  },
  'c10-7-ex7-1-q2': {
    understand: { en: "The total area includes the curved wall and two identical circular ends. Only the wall is five sixths of the total.", ta: "மொத்தப் பரப்பில் வளைந்த பக்கமும் சமமான இரு வட்ட முனைகளும் உள்ளன. வளைந்த பக்கம் மட்டும் மொத்தத்தில் ஆறில் ஐந்து பங்கு." },
    plan: { en: "Subtract the wall area from the total and divide the remainder equally between the ends. Find the radius from one end, then use the wall area to find the height.", ta: "மொத்தத்திலிருந்து வளைபரப்பைக் கழித்து மீதியை இரு முனைகளுக்கும் சமமாகப் பிரிக்கவும். ஒரு முனைப் பரப்பிலிருந்து ஆரத்தையும் வளைபரப்பிலிருந்து உயரத்தையும் காண்க." },
    verify: { en: "The radius gives a circumference of 44 cm. Unrolling the wall makes a 44 by 35 rectangle of area 1540. The two 154-square-centimetre ends restore the total 1848.", ta: "ஆரம் 44 செ.மீ சுற்றளவைத் தருகிறது. வளைந்த பக்கத்தை விரித்தால் 44 × 35 செவ்வகமாகி பரப்பு 1540. தலா 154 சதுர செ.மீ கொண்ட இரு முனைகளையும் சேர்த்தால் மொத்தம் 1848." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Calculate the area of the curved wall.", "ta": "வளைந்த பக்கத்தின் பரப்பைக் கணக்கிடவும்."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-1-q3': {
    understand: { en: "The thickness is radial, so subtract it from the outside radius. The exposed surfaces include two curved walls and two ring-shaped ends.", ta: "தடிமன் ஆரத் திசையில் உள்ளதால் அதை வெளி ஆரத்திலிருந்து கழிக்கவும். வெளிப்பட்ட பரப்புகளில் இரு வளைந்த பக்கங்களும் இரு வளைய முனைகளும் அடங்கும்." },
    plan: { en: "Add the outer and inner curved areas and the two annuli. Factor the sum before using 22/7 for π.", ta: "வெளி, உள் வளைபரப்புகளையும் இரு வட்ட வளையங்களையும் கூட்டுக. π-க்கு 22/7 பிரதியிடுவதற்கு முன் கூடுதலைக் காரணிப்படுத்துக." },
    verify: { en: "The outer and inner walls contribute 416π and 312π. The two end rings together add 224π, giving 952π square centimetres.", ta: "வெளி மற்றும் உள் வளைந்த பக்கங்களின் பரப்புகள் 416π, 312π. இரு முனை வளையங்களின் மொத்தம் 224π. ஆகவே 952π சதுர செ.மீ கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Recover the inner radius from the wall thickness.", "ta": "சுவர்த் தடிமனிலிருந்து உள் ஆரத்தைக் காண்க."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-1-q4': {
    understand: { en: "Each axis of rotation becomes a cone height. The other perpendicular leg becomes its radius, and the hypotenuse is the common slant height.", ta: "ஒவ்வொரு சுழற்சி அச்சும் கூம்பின் உயரமாகும். மற்ற செங்குத்துப் பக்கம் அதன் ஆரம். கர்ணம் இரு கூம்புகளுக்கும் பொது சாயுயரம்." },
    plan: { en: "Use Pythagoras to obtain PQ. Then calculate the lateral areas for rotations about QR and PQ in that order.", ta: "பிதாகரஸ் தேற்றத்தால் PQ-ஐக் காண்க. பின்னர் QR, PQ ஆகியவற்றைச் சுற்றிச் சுழலும்போது கிடைக்கும் கூம்புகளின் வளைபரப்புகளை அதே வரிசையில் கணக்கிடுக." },
    verify: { en: "The factor π times 20 is common to the two areas, so their ratio is the ratio 12:16 of their radii.", ta: "π மற்றும் 20 ஆகியவற்றின் பெருக்கல் இரு பரப்புகளுக்கும் பொதுக்காரணி. எனவே அவற்றின் விகிதம் ஆரங்களின் 12:16 என்ற விகிதமே." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the missing perpendicular side of the triangle.", "ta": "முக்கோணத்தின் தெரியாத செங்குத்துப் பக்கத்தைக் காண்க."}}, {"indexes": [1, 2], "marks": 1}, {"indexes": [3, 4], "marks": 2}]
  },
  'c10-7-ex7-1-q5': {
    understand: { en: "The floor area belongs to the circular base. The given 19 m is the slanted side from the rim to the apex.", ta: "தரைப் பரப்பு வட்ட அடிக்கு உரியது. கொடுக்கப்பட்ட 19 மீ என்பது விளிம்பிலிருந்து உச்சிவரையிலான சாயுயரம்." },
    plan: { en: "Multiply the allowance per person by four, then find the squared radius. Use the right triangle through the axis to find perpendicular height.", ta: "ஒருவருக்கான பரப்பை நான்கால் பெருக்கி ஆரத்தின் வர்க்கத்தைக் காண்க. அச்சு வழியாக உள்ள செங்கோண முக்கோணத்தால் செங்குத்து உயரத்தைக் காண்க." },
    verify: { en: "Adding the derived squared height 333 to the squared radius 28 gives 361, the square of the stated slant height 19.", ta: "பெற்ற உயரத்தின் வர்க்கம் 333 உடன் ஆரத்தின் வர்க்கம் 28-ஐக் கூட்டினால் கொடுக்கப்பட்ட சாயுயரம் 19-இன் வர்க்கம் 361 கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the combined floor area for four people.", "ta": "நான்கு நபர்களுக்குத் தேவையான மொத்தத் தரைப்பரப்பைக் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}]
  },
  'c10-7-ex7-1-q6': {
    understand: { en: "The caps use paper for the curved side of each cone. The supplied dimensions are the radius and perpendicular height.", ta: "ஒவ்வொரு தொப்பிக்கும் கூம்பின் வளைந்த பக்கத்திற்குக் காகிதம் தேவை. கொடுக்கப்பட்டவை ஆரமும் செங்குத்து உயரமும் ஆகும்." },
    plan: { en: "Find the slant height using Pythagoras. Calculate one cap's curved area and divide the total sheet area by it, using the textbook area model.", ta: "பிதாகரஸ் தேற்றத்தால் சாயுயரத்தைக் காண்க. ஒரு தொப்பியின் வளைபரப்பைக் கணக்கிட்டுப் பாடநூலின் பரப்பு மாதிரியின்படி மொத்தத் தாள் பரப்பை அதனால் வகுக்கவும்." },
    verify: { en: "At π = 22/7, multiplying the lateral area 65π by 28 gives exactly 5720 square centimetres in the idealized model.", ta: "π = 22/7 எனில் 65π என்ற வளைபரப்பை 28-ஆல் பெருக்கும்போது பரப்பு மாதிரியில் சரியாக 5720 சதுர செ.மீ கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the slant height of one cap.", "ta": "ஒரு தொப்பியின் சாயுயரத்தைக் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}]
  },
  'c10-7-ex7-1-q7': {
    understand: { en: "The radii are in the ratio 1:3. The common height is three times the smaller radius, which equals the larger radius.", ta: "ஆரங்கள் 1:3 என்ற விகிதத்தில் உள்ளன. பொதுவான உயரம் சிறிய ஆரத்தின் மும்மடங்கு, அதாவது பெரிய ஆரத்திற்குச் சமம்." },
    plan: { en: "Use a single positive parameter for both radii. Compute the slant heights separately and compare the products of radius and slant height.", ta: "இரு ஆரங்களுக்கும் ஒரே நேர்ம மாறியைப் பயன்படுத்துக. சாயுயரங்களைத் தனித்தனியாகக் கணக்கிட்டு ஆரம், சாயுயரம் ஆகியவற்றின் பெருக்கல்களை ஒப்பிடுக." },
    verify: { en: "Take the smaller radius to be one unit. The heights are both three, so the radius–slant products are √10 and 9√2. Their ratio reduces to √5:9.", ta: "சிறிய ஆரத்தை ஓர் அலகாகக் கொள்க. உயரங்கள் இரண்டும் மூன்று. அதனால் ஆரம், சாயுயரம் ஆகியவற்றின் பெருக்கல்கள் √10, 9√2. அவற்றின் விகிதம் √5:9 ஆகச் சுருங்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Express both radii and the common height with one parameter.", "ta": "இரு ஆரங்களையும் பொது உயரத்தையும் ஒரே மாறியால் எழுதுக."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3, 4], "marks": 1}]
  },
  'c10-7-ex7-1-q8': {
    understand: { en: "A 25 percent radius increase multiplies the radius by five fourths. The surface area depends on its square.", ta: "ஆரம் 25 சதவீதம் அதிகரித்தால் ஆரம் நான்கில் ஐந்து மடங்காகும். பரப்பளவு ஆரத்தின் வர்க்கத்தைப் பொறுத்தது." },
    plan: { en: "Square the radius factor to find the ratio of new to original area. Remove the original whole and convert the extra fraction to a percentage.", ta: "ஆரக் காரணியை வர்க்கப்படுத்திப் புதிய மற்றும் தொடக்கப் பரப்புகளின் விகிதத்தைப் பெறுக. தொடக்க முழுமையைக் கழித்து கூடுதல் பின்னத்தைச் சதவீதமாக மாற்றுக." },
    verify: { en: "Testing radii 4 and 5 makes their areas proportional to 16 and 25. The extra 9 relative to the original 16 is 56.25 percent.", ta: "ஆரங்கள் 4, 5 எனச் சோதித்தால் பரப்புகள் 16, 25-க்கு நேர்விகிதத்தில் அமையும். தொடக்க 16-க்கு ஒப்பான கூடுதல் 9 என்பது 56.25 சதவீதம்." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Record the area formula and the new radius factor.", "ta": "பரப்பளவுச் சூத்திரத்தையும் புதிய ஆரக் காரணியையும் எழுதுக."}}, {"indexes": [2], "marks": 1}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-1-q9': {
    understand: { en: "Halve each diameter to obtain the corresponding radius. Painting all over includes the inner and outer bowls and the flat ring at the rim.", ta: "ஒவ்வொரு விட்டத்தையும் பாதியாக்கி அதற்குரிய ஆரத்தைப் பெறுக. முழுமையாகப் பூசுவதில் உள், வெளி வளைபரப்புகளும் விளிம்பிலுள்ள தட்டையான வளையமும் அடங்கும்." },
    plan: { en: "Calculate both curved hemisphere areas and the annular rim area. Add them before applying the rate per square centimetre.", ta: "இரு அரைக்கோளங்களின் வளைபரப்புகளையும் விளிம்பு வளையப் பரப்பையும் கணக்கிடுக. அவற்றைக் கூட்டிய பின் சதுர செ.மீ ஒன்றுக்கான விலையால் பெருக்கவும்." },
    verify: { en: "The surface terms are 392π, 200π and 96π. Their sum times ₹0.14 gives ₹302.72 using π as 22/7.", ta: "பரப்பு உறுப்புகள் 392π, 200π, 96π. அவற்றின் கூடுதலை ₹0.14-ஆல் பெருக்கினால் π-க்கு 22/7 எடுத்தபோது ₹302.72 கிடைக்கும்." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert the two diameters into radii.", "ta": "இரு விட்டங்களையும் ஆரங்களாக மாற்றுக."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 2}]
  },
  'c10-7-ex7-1-q10': {
    understand: { en: "The figure gives top radius 6 cm, bottom radius 12 cm and perpendicular height 8 cm. The paint covers the slope and the top disk.", ta: "படத்தில் மேல் ஆரம் 6 செ.மீ, கீழ் ஆரம் 12 செ.மீ, செங்குத்து உயரம் 8 செ.மீ. சாய்வுப் பரப்பும் மேல் வட்டமும் பூசப்படுகின்றன." },
    plan: { en: "Use the radius difference and the vertical height to find the slant height. Add the curved frustum area and the top disk, then apply the rate.", ta: "ஆர வேறுபாட்டையும் செங்குத்து உயரத்தையும் பயன்படுத்திச் சாயுயரத்தைக் காண்க. இடைக்கண்ட வளைபரப்புடன் மேல் வட்டப் பரப்பைக் கூட்டி விலையால் பெருக்குக." },
    verify: { en: "Extending the cross-section to a full cone gives slant lengths 20 and 10. Subtracting the two cone walls gives 180π and the top adds 36π. The rate doubles their sum.", ta: "அச்சு வெட்டைப் பெரிய கூம்பாக நீட்டினால் சாயுயரங்கள் 20, 10 கிடைக்கும். இரு கூம்பு வளைபரப்புகளின் வேறுபாடு 180π. மேல் வட்டம் 36π சேர்க்கிறது. விலை வீதம் அவற்றின் கூடுதலை இரட்டிப்பாக்குகிறது." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Read the labelled lengths and find the slant height.", "ta": "படத்தில் குறித்த நீளங்களை வாசித்துச் சாயுயரத்தைக் காண்க."}}, {"indexes": [2, 3], "marks": 2}, {"indexes": [4, 5], "marks": 1}]
  },
  'c10-7-unit-q1': {
    understand: { en: "Compare the bottle volume to one full cylindrical barrel. Use cubic centimetres for both, since the diameter is given in millimetres and the bottle in litres.", ta: "பாட்டிலின் கனஅளவை ஒரு முழு உருளை மைக்குழாயின் கனஅளவுடன் ஒப்பிடுக. விட்டம் மி.மீ-யிலும் பாட்டில் லிட்டரிலும் இருப்பதால் இரண்டையும் கன செ.மீ அலகுக்கு மாற்றுக." },
    plan: { en: "Convert both units and halve the diameter. Divide the bottle volume by one barrel volume, then multiply by the average word count per barrel.", ta: "இரு அலகுகளையும் மாற்றி விட்டத்தைப் பாதியாக்குக. பாட்டிலின் கனஅளவை ஒரு குழாயின் கனஅளவால் வகுத்து, ஒரு குழாயால் எழுதக்கூடிய சராசரி சொல் எண்ணிக்கையால் பெருக்குக." },
    verify: { en: "The barrel holds 11/8 cubic centimetres in the textbook approximation. This gives 240 words per cubic centimetre. The bottle holds 200 cubic centimetres, hence 48,000 words.", ta: "பாடநூல் தோராயத்தில் குழாயில் 11/8 கன செ.மீ மை உள்ளது. அதன்படி ஒரு கன செ.மீ-க்கு 240 சொற்கள். 200 கன செ.மீ பாட்டிலில் 48,000 சொற்கள் எழுதலாம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert the diameter and bottle capacity to matching units.", "ta": "விட்டத்தையும் பாட்டிலின் கொள்ளளவையும் பொருந்தும் அலகுகளுக்கு மாற்றுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-unit-q2': {
    understand: { en: "The full tank holds a hemisphere of water. The pipe rate is constant and expressed in litres per second.", ta: "முழுத் தொட்டியிலும் ஓர் அரைக்கோளக் கனஅளவு நீர் உள்ளது. குழாயின் மாறாத வீதம் வினாடிக்கு லிட்டரில் தரப்பட்டுள்ளது." },
    plan: { en: "Find the hemispherical capacity in cubic metres and convert it to litres. Divide by the rate, then divide seconds by 60.", ta: "அரைக்கோளக் கொள்ளளவைக் கன மீட்டரில் கண்டு லிட்டராக மாற்றுக. அதை வீதத்தால் வகுத்து, வினாடிகளை 60-ஆல் வகுக்கவும்." },
    verify: { en: "Each minute drains 420 litres. At 26 minutes the pipe removes 10,920 litres, and at 27 minutes it would remove 11,340 litres. The capacity is between them.", ta: "ஒவ்வொரு நிமிடமும் 420 லிட்டர் வெளியேறும். 26 நிமிடங்களில் 10,920 லிட்டரும் 27 நிமிடங்களில் 11,340 லிட்டரும் வெளியேற்ற முடியும். கொள்ளளவு இவற்றுக்கு இடையில் உள்ளது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the capacity from the radius.", "ta": "ஆரத்திலிருந்து கொள்ளளவைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-unit-q3': {
    understand: { en: "Use the textbook axial construction: the right circular cone stands on the flat circular face of the hemisphere and has its apex on the axis.", ta: "பாடநூலின் அச்சுவழி அமைப்பைப் பயன்படுத்துக. நேர் வட்டக் கூம்பின் அடி அரைக்கோளத்தின் தட்டை வட்ட முகத்தில் உள்ளது; உச்சி அச்சில் உள்ளது." },
    plan: { en: "Use the full circular face for the largest base and put the apex at the pole to obtain height r. Substitute these dimensions in the cone volume formula.", ta: "பெரிய அடிக்கு முழு வட்ட முகத்தையும் பயன்படுத்தி உச்சியைத் துருவத்தில் வைக்கவும். உயரம் r. இவ்வளவுகளைக் கூம்புக் கனஅளவுச் சூத்திரத்தில் பிரதியிடுக." },
    verify: { en: "In this construction the hemisphere's axial section contains the straight sides of the cone. The base radius and height each reach r, and the volume is half the hemisphere's volume.", ta: "இந்த அமைப்பில் அரைக்கோளத்தின் அச்சுவழி வெட்டுக்குள் கூம்பின் நேர்ப் பக்கங்கள் அடங்குகின்றன. அடி ஆரமும் உயரமும் தலா r. கூம்பு, அரைக்கோளக் கனஅளவில் பாதியைக் கொண்டது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the largest base and height from the axial construction.", "ta": "அச்சுவழி அமைப்பிலிருந்து பெரிய அடியையும் உயரத்தையும் காண்க."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-7-unit-q4': {
    understand: { en: "Tin forms the curved frustum wall and the curved cylindrical tube. Their shared circular seam contributes no separate area.", ta: "தகரம் இடைக்கண்ட வளைந்த பக்கத்தையும் உருளைக் குழாயின் வளைந்த பக்கத்தையும் உருவாக்குகிறது. இணையும் வட்ட விளிம்புக்கு தனிப் பரப்பு இல்லை." },
    plan: { en: "Subtract cylinder length from total height. Compute the slant height from the difference of radii, then add both curved areas.", ta: "மொத்த உயரத்திலிருந்து உருளை நீளத்தைக் கழிக்கவும். ஆர வேறுபாட்டிலிருந்து சாயுயரத்தைக் கணக்கிட்டு இரு வளைபரப்புகளையும் கூட்டுக." },
    verify: { en: "The frustum wall area is 169π and the unrolled tube area is 80π. Their sum is 249π square centimetres.", ta: "இடைக்கண்ட வளைபரப்பு 169π. விரிக்கப்பட்ட குழாயின் பரப்பு 80π. அவற்றின் கூடுதல் 249π சதுர செ.மீ." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find both radii and the perpendicular frustum height.", "ta": "இரு ஆரங்களையும் இடைக்கண்டத்தின் செங்குத்து உயரத்தையும் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}]
  },
  'c10-7-unit-q5': {
    understand: { en: "Treat a coin as a short cylinder. Melting keeps the total volume of metal and converts the 2 mm thickness to the cylinder's centimetre units.", ta: "ஒரு நாணயத்தைக் குறைந்த உயரமுள்ள உருளையாகக் கருதுக. உருக்கும்போது உலோகக் கனஅளவு மாறாது. 2 மி.மீ தடிமனை உருளை அளவுகளுக்குரிய செ.மீ-க்கு மாற்றுக." },
    plan: { en: "Halve both diameters and write volume conservation. Divide the final cylinder volume by one coin's volume.", ta: "இரு விட்டங்களையும் பாதியாக்கிக் கனஅளவு மாறாமையை எழுதுக. இறுதி உருளைக் கனஅளவை ஒரு நாணயக் கனஅளவால் வகுக்கவும்." },
    verify: { en: "The final radius is three times a coin's radius, giving nine times its base area. The final height is 50 times its thickness. Their product gives 450 coins.", ta: "இறுதி ஆரம் நாணய ஆரத்தின் மூன்று மடங்கு என்பதால் அடிப்பரப்பு ஒன்பது மடங்கு. இறுதி உயரம் அதன் தடிமனின் 50 மடங்கு. பெருக்கினால் 450 நாணயங்கள் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write both radii and heights in centimetres.", "ta": "இரு ஆரங்களையும் உயரங்களையும் சென்டிமீட்டரில் எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-unit-q6': {
    understand: { en: "The original metal is an annular cylinder. The final rod is solid and its diameter is twice the radius found from equal volumes.", ta: "தொடக்க உலோகம் வளைய அடி கொண்ட உருளை. இறுதித் தண்டு திட உருளை. சம கனஅளவுகளால் பெறும் ஆரத்தின் இருமடங்கு அதன் விட்டம்." },
    plan: { en: "Subtract the squared inner radius from the squared outer radius. Multiply by the old length, match the new cylinder volume, then double the positive radius.", ta: "வெளி ஆரத்தின் வர்க்கத்திலிருந்து உள் ஆரத்தின் வர்க்கத்தைக் கழிக்கவும். பழைய நீளத்தால் பெருக்கிப் புதிய உருளைக் கனஅளவுடன் சமப்படுத்துக. கிடைக்கும் நேர்ம ஆரத்தை இரட்டிப்பாக்குக." },
    verify: { en: "A 4.8 cm diameter gives radius 2.4 cm. Its square times the 12 cm length is 69.12, matching the original shell volume after cancelling π.", ta: "4.8 செ.மீ விட்டம் 2.4 செ.மீ ஆரத்தைத் தருகிறது. அதன் வர்க்கத்தை 12 செ.மீ நீளத்தால் பெருக்கினால் 69.12. π-ஐ நீக்கிய தொடக்க உலோகக் கனஅளவுடன் அது பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the volume of the original metal shell.", "ta": "தொடக்க உலோக உருளையின் கனஅளவைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-unit-q7': {
    understand: { en: "The two given perimeters are circumferences of the ends. Slant height is the distance across the curved surface between them.", ta: "கொடுக்கப்பட்ட இரு சுற்றளவுகளும் முனை வட்டங்களின் சுற்றளவுகள். அவற்றுக்கிடையே வளைபரப்பில் உள்ள தொலைவு சாயுயரம்." },
    plan: { en: "Use the mean of the circumferences and multiply it by the slant height. Apply ₹100 per square metre to that area.", ta: "இரு சுற்றளவுகளின் சராசரியைச் சாயுயரத்தால் பெருக்குக. அப்பரப்புக்கு சதுர மீட்டருக்கு ₹100 என்ற வீதத்தைப் பயன்படுத்துக." },
    verify: { en: "The average circumference is 17 m, so the area is 68 square metres. Four lots of 17 square metres at ₹100 each also cost ₹6,800.", ta: "சராசரி சுற்றளவு 17 மீ என்பதால் பரப்பு 68 சதுர மீ. 17 சதுர மீ வீதம் நான்கு பகுதிகளுக்கு தலா ₹100 வீதத்தில் ₹6,800 ஆகும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Combine the circumferences to identify the mean.", "ta": "சுற்றளவுகளின் சராசரியைக் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-unit-q8': {
    understand: { en: "The outer measurement 14 cm is a diameter. The material is the difference of the outer and inner hemisphere volumes.", ta: "14 செ.மீ என்ற வெளி அளவு விட்டம். பொருளின் கனஅளவு வெளி மற்றும் உள் அரைக்கோளங்களின் கனஅளவு வேறுபாடு." },
    plan: { en: "Convert the outer diameter to radius and equate that volume difference to the given quantity. Take the positive cube root for the inner radius and subtract the radii.", ta: "வெளி விட்டத்தை ஆரமாக மாற்றி கனஅளவு வேறுபாட்டைக் கொடுக்கப்பட்ட அளவுக்குச் சமப்படுத்துக. உள் ஆரத்துக்கு நேர்ம கனமூலத்தை எடுத்து ஆரங்களின் வேறுபாட்டைக் காண்க." },
    verify: { en: "The difference of cubes for radii 7 and 5 is 218. Multiplying it by two thirds of π returns 436π/3 cubic centimetres.", ta: "7, 5 ஆரங்களின் கனங்களின் வேறுபாடு 218. அதை π-இன் மூன்றில் இரு பங்கால் பெருக்கினால் 436π/3 கன செ.மீ திரும்பக் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert the outer diameter to its radius.", "ta": "வெளி விட்டத்தை அதன் ஆரமாக மாற்றுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-unit-q9': {
    understand: { en: "The volume and the circular base area are known. The slant height belongs to the right triangle with the perpendicular height and the radius.", ta: "கனஅளவும் வட்ட அடிப்பரப்பும் தெரியும். செங்குத்து உயரமும் ஆரமும் உள்ள செங்கோண முக்கோணத்தில் சாயுயரம் அமைந்துள்ளது." },
    plan: { en: "Divide three times the volume by the base area to obtain height. Use the base area for the radius, then apply Pythagoras.", ta: "கனஅளவின் மும்மடங்கை அடிப்பரப்பால் வகுத்து உயரத்தைப் பெறுக. அடிப்பரப்பிலிருந்து ஆரத்தைக் கண்டு பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துக." },
    verify: { en: "Dividing the volume by the base area gives 5 cm, one third of the perpendicular height. The squared legs 225 and 64 add to 289, the square of 17.", ta: "கனஅளவை அடிப்பரப்பால் வகுத்தால் 5 செ.மீ. அதன் மும்மடங்கு உயரம் 15 செ.மீ. நேரடியாகப் பக்க வர்க்கங்கள் 225, 64 ஆகியவற்றின் கூடுதல் 289 என்பது 17-இன் வர்க்கம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert the mixed numbers to fractions.", "ta": "கலப்பெண்களைப் பின்னங்களாக மாற்றுக."}}, {"indexes": [1, 2], "marks": 1}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-unit-q10': {
    understand: { en: "After joining the two radii, the old radius becomes the cone's slant height and the sector's arc becomes the circular base boundary.", ta: "இரு ஆரங்களையும் இணைத்தபின் பழைய ஆரம் கூம்பின் சாயுயரமாகவும் வட்டக்கோணப் பகுதியின் வில் அடிவட்டச் சுற்றளவாகவும் மாறும்." },
    plan: { en: "Use the arc fraction 216 out of 360 to find the base radius. Then find the perpendicular height with Pythagoras and substitute both into the volume formula.", ta: "360-இல் 216 என்ற வில் பின்னத்தால் அடி ஆரத்தைக் காண்க. பிதாகரஸ் தேற்றத்தால் செங்குத்து உயரத்தைப் பெற்று, இரண்டையும் கனஅளவுச் சூத்திரத்தில் பிரதியிடுக." },
    verify: { en: "The axial triangle has sides 12.6, 16.8 and 21 in the ratio 3:4:5. Its radius also gives a circumference equal to 60 percent of the original 21 cm circle's circumference.", ta: "அச்சுவழி முக்கோணத்தின் பக்கங்கள் 12.6, 16.8, 21 ஆகியவை 3:4:5 விகிதத்தில் உள்ளன. அதன் ஆரம் தரும் சுற்றளவு தொடக்க 21 செ.மீ ஆர வட்டத்தின் சுற்றளவில் 60 சதவீதம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the sector radius with the cone's slant height.", "ta": "வட்டக்கோணப் பகுதியின் ஆரத்தைக் கூம்பின் சாயுயரமாகக் குறிக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}]
  },
  'c10-7-ex7-2-q1': {
    understand: { en: "The dug earth fills a circular ring around the well. Its outer radius is the well radius plus the width of the ring.", ta: "தோண்டிய மண் கிணற்றைச் சுற்றிய வட்ட வளையத்தை நிரப்புகிறது. வளையத்தின் வெளி ஆரம் கிணற்றின் ஆரத்துடன் வளைய அகலத்தைக் கூட்டியதாகும்." },
    plan: { en: "Find the well volume and the ring's base area. Equate the two volumes to solve for the embankment height.", ta: "கிணற்றின் கனஅளவையும் வளையத்தின் அடிப்பரப்பையும் காண்க. இரு கனஅளவுகளையும் சமப்படுத்தி மேட்டின் உயரத்தைக் காண்க." },
    verify: { en: "The annular base area is three times the well's base area. With equal volumes, the embankment height is one third of the well depth.", ta: "வளைய அடிப்பரப்பு கிணற்றின் அடிப்பரப்பின் மும்மடங்கு. கனஅளவுகள் சமம் என்பதால் மேட்டின் உயரம் கிணற்று ஆழத்தில் மூன்றில் ஒரு பங்கு." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the volume of earth removed from the well.", "ta": "கிணற்றிலிருந்து எடுத்த மண்ணின் கனஅளவைக் காண்க."}}, {"indexes": [2], "marks": 1}, {"indexes": [3], "marks": 2}]
  },
  'c10-7-ex7-2-q2': {
    understand: { en: "The stated depth is the initial water level. The question asks for its rise after complete submersion.", ta: "கொடுக்கப்பட்ட ஆழம் தொடக்க நீர்மட்டம். திண்மம் முழுவதும் மூழ்கிய பின் நீர்மட்டத்தின் அதிகரிப்பைக் கேட்கிறது." },
    plan: { en: "Calculate the displaced volume from the metal cylinder. Divide it by the base area of the glass.", ta: "உலோக உருளையிலிருந்து இடம்பெயரும் நீரின் கனஅளவைக் கணக்கிடுக. அதைக் கண்ணாடிக் குவளையின் அடிப்பரப்பால் வகுக்கவும்." },
    verify: { en: "The glass radius is double the metal radius, so its area is four times as large. The same volume fills a layer one quarter of the 4 cm metal height.", ta: "குவளையின் ஆரம் உலோக ஆரத்தின் இருமடங்கு. எனவே அதன் அடிப்பரப்பு நான்கு மடங்கு. அதே கனஅளவு, உலோகத்தின் 4 செ.மீ உயரத்தில் கால் பங்கு தடிமனுள்ள அடுக்கை நிரப்பும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert the glass diameter to radius.", "ta": "குவளையின் விட்டத்தை ஆரமாக மாற்றுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-ex7-2-q3': {
    understand: { en: "The circumference is measured around the circular base. The given height is perpendicular to that base.", ta: "சுற்றளவு வட்ட அடியைச் சுற்றி அளக்கப்படுகிறது. கொடுத்த உயரம் அந்த அடிக்குச் செங்குத்தானது." },
    plan: { en: "Use circumference to find radius with π = 22/7, then multiply the base area by one third of the height.", ta: "π = 22/7 கொண்டு சுற்றளவிலிருந்து ஆரத்தைக் காண்க. அடிப்பரப்பை உயரத்தின் மூன்றில் ஒரு பங்கால் பெருக்குக." },
    verify: { en: "The base area is half of 484 times 77, which is 18,634 square centimetres. Multiplying this by 35 returns 652,190 cubic centimetres.", ta: "484-க்கும் 77-க்கும் உள்ள பெருக்கலின் பாதி 18,634 சதுர செ.மீ என்பது அடிப்பரப்பு. அதை 35-ஆல் பெருக்கினால் 652,190 கன செ.மீ கிடைக்கும்." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Use the circular circumference to find the radius.", "ta": "வட்டச் சுற்றளவைப் பயன்படுத்தி ஆரத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-ex7-2-q4': {
    understand: { en: "The full container has the cone's volume. The discharge rate is 25 cubic metres per minute and the final time is rounded to a whole minute.", ta: "முழுக் கொள்கலன் கூம்பின் கனஅளவைக் கொண்டது. வெளியேற்ற வீதம் நிமிடத்திற்கு 25 கன மீ. இறுதி நேரம் முழு நிமிடத்திற்கு வட்டமிடப்படும்." },
    plan: { en: "Find the cone's volume and divide it by 25. Round only after calculating the time.", ta: "கூம்பின் கனஅளவைக் கண்டு 25-ஆல் வகுக்கவும். நேரத்தைக் கணக்கிட்ட பின்னரே வட்டமிடுக." },
    verify: { en: "The 62-minute mark corresponds to 1550 cubic metres. The 63-minute mark corresponds to 1575, which is closer to the cone capacity.", ta: "62 நிமிடத்தில் 1550 கன மீ வெளியேறும். 63 நிமிடத்தில் 1575 கன மீ வெளியேறும். அது கூம்பின் கொள்ளளவுக்கு அருகில் உள்ளது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the volume of petrol in the full cone.", "ta": "முழுக் கூம்பிலுள்ள பெட்ரோலின் கனஅளவைக் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-ex7-2-q5': {
    understand: { en: "The 6 cm and 8 cm legs exchange the roles of radius and height as the axis of rotation changes.", ta: "சுழற்சி அச்சு மாறும்போது 6 செ.மீ, 8 செ.மீ செங்குத்துப் பக்கங்கள் ஆரம், உயரம் ஆகிய பங்குகளைப் பரிமாறுகின்றன." },
    plan: { en: "Write both cone volumes with their assigned radii and heights. Subtract the smaller result from the larger.", ta: "அவற்றுக்குரிய ஆரங்களையும் உயரங்களையும் கொண்டு இரு கூம்புக் கனஅளவுகளை எழுதுக. பெரிய மதிப்பிலிருந்து சிறியதைக் கழிக்கவும்." },
    verify: { en: "Both volumes contain the common factor π times 6 times 8 divided by 3. The remaining factors differ by two, giving 32π.", ta: "இரு கனஅளவுகளிலும் π × 6 × 8-ஐ 3-ஆல் வகுத்த பொதுக்காரணி உள்ளது. மீதிக் காரணிகளின் வேறுபாடு இரண்டு என்பதால் 32π கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the two perpendicular sides used as axes.", "ta": "அச்சுகளாகப் பயன்படும் இரு செங்குத்துப் பக்கங்களை அடையாளம் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 1}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-2-q6': {
    understand: { en: "The cones have equal base radii, hence the same base area. Their volumes are in the order 3600, then 5040.", ta: "கூம்புகளுக்கு சம அடி ஆரங்கள் உள்ளதால் ஒரே அடிப்பரப்பு. அவற்றின் கனஅளவுகள் வரிசையில் 3600, 5040." },
    plan: { en: "Take the ratio of the volume formulas and cancel the common base factor. Reduce the given volume ratio.", ta: "கனஅளவுச் சூத்திரங்களின் விகிதத்தை எடுத்து பொதுவான அடிக் காரணியை நீக்குக. கொடுக்கப்பட்ட கனஅளவு விகிதத்தைச் சுருக்குக." },
    verify: { en: "A common base factor of 720 would give volumes 720 × 5 and 720 × 7, exactly 3600 and 5040.", ta: "பொது அடிக் காரணி 720 எனில் கனஅளவுகள் 720 × 5, 720 × 7. இவை சரியாக 3600, 5040." },
    historicalMarks: 2,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Write the two volume expressions with their common base factor.", "ta": "பொது அடிக் காரணியுடன் இரு கனஅளவு கோவைகளையும் எழுதுக."}}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-ex7-2-q7': {
    understand: { en: "The radius ratio refers to the first sphere compared with the second. Volume scales with the cube of radius.", ta: "ஆர விகிதம் முதல் கோளத்தை இரண்டாம் கோளத்துடன் ஒப்பிடுகிறது. கனஅளவு ஆரத்தின் கனத்திற்கு ஏற்ப மாறுகிறது." },
    plan: { en: "Write the volume ratio, cancel the common constant and cube each part of the radius ratio.", ta: "கனஅளவு விகிதத்தை எழுதி பொதுமாறிலியை நீக்குக. ஆர விகிதத்தின் ஒவ்வொரு பகுதியையும் கனப்படுத்துக." },
    verify: { en: "Radii 4 and 7 produce volumes with common factor 4π/3 and cube factors 64 and 343, so their ratio is unchanged when both radii are scaled together.", ta: "4, 7 ஆரங்கள் 4π/3 பொதுக்காரணியையும் 64, 343 கனக்காரணிகளையும் தருகின்றன. இரு ஆரங்களையும் ஒரே அளவில் மாற்றினாலும் விகிதம் மாறாது." },
    historicalMarks: 2,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Use the ratio of the radii in the volume formulas.", "ta": "கனஅளவுச் சூத்திரங்களில் ஆர விகிதத்தைப் பயன்படுத்துக."}}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-ex7-2-q8': {
    understand: { en: "The hemisphere's total area includes its flat circular face. Compare the sphere volume first and the hemisphere volume second.", ta: "அரைக்கோளத்தின் மொத்தப் பரப்பில் தட்டை வட்ட முகமும் அடங்குகிறது. முதலில் கோளம், பின்னர் அரைக்கோளம் என்ற வரிசையில் கனஅளவுகளை ஒப்பிடுக." },
    plan: { en: "Equate the two total areas to obtain the radius ratio. The volume ratio is twice the cube of that radius ratio.", ta: "இரு மொத்தப் பரப்புகளையும் சமப்படுத்தி ஆர விகிதத்தைப் பெறுக. கனஅளவு விகிதம் அந்த ஆர விகிதத்தின் கனத்தின் இருமடங்கு." },
    verify: { en: "Choosing hemisphere radius 2 and sphere radius √3 gives total area 12π for both. The volumes are 4√3π and 16π/3, in the stated ratio.", ta: "அரைக்கோள ஆரம் 2, கோள ஆரம் √3 எனில் இரண்டின் மொத்தப் பரப்பும் 12π. கனஅளவுகள் 4√3π, 16π/3. அவை கேட்ட விகிதத்தில் உள்ளன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the formula for each total surface area.", "ta": "ஒவ்வொரு மொத்தப் புறப்பரப்பிற்கும் சூத்திரத்தை எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}]
  },
  'c10-7-ex7-2-q9': {
    understand: { en: "The given areas are the outer and inner spherical surfaces. The required volume is the copper between them.", ta: "கொடுக்கப்பட்ட பரப்புகள் வெளி மற்றும் உள் கோளப் பரப்புகள். அவற்றுக்கிடையே உள்ள தாமிரத்தின் கனஅளவு தேவை." },
    plan: { en: "Recover each radius by dividing its area by 4π and taking a square root. Subtract the inner volume from the outer volume.", ta: "ஒவ்வொரு பரப்பை 4π-ஆல் வகுத்து வர்க்கமூலம் எடுத்து ஆரத்தைப் பெறுக. வெளிக் கனஅளவிலிருந்து உள் கனஅளவைக் கழிக்கவும்." },
    verify: { en: "The difference of radius cubes is 3 times the sum 144 + 108 + 81. This gives 999, so the material volume is 1332π cubic centimetres.", ta: "ஆரக் கனங்களின் வேறுபாடு 144 + 108 + 81 என்ற கூடுதலின் மும்மடங்கு. இதனால் 999 கிடைக்கிறது. பொருளின் கனஅளவு 1332π கன செ.மீ." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the inner and outer radii from their separate areas.", "ta": "தனித்தனி பரப்புகளிலிருந்து உள், வெளி ஆரங்களைக் காண்க."}}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-2-q10': {
    understand: { en: "The frustum gives a capacity in cubic centimetres. Milk is priced in litres, so convert the capacity before using the price.", ta: "இடைக்கண்டம் கன செ.மீ-யில் கொள்ளளவைத் தருகிறது. பாலின் விலை லிட்டரில் தரப்படுவதால் விலையைப் பயன்படுத்தும் முன் கொள்ளளவை மாற்றுக." },
    plan: { en: "Calculate the full frustum volume, divide by 1000 to obtain litres, then multiply by ₹40.", ta: "முழு இடைக்கண்டக் கனஅளவைக் கணக்கிட்டு 1000-ஆல் வகுத்து லிட்டராக மாற்றுக. பின்னர் ₹40-ஆல் பெருக்குக." },
    verify: { en: "Extending the sides to meet yields similar cones of heights 80/3 and 32/3. Subtracting their volumes also gives 3328π cubic centimetres.", ta: "பக்கங்களை நீட்டித்துச் சந்திக்கச் செய்தால் 80/3, 32/3 உயரங்கள் கொண்ட வடிவொத்த கூம்புகள் கிடைக்கும். அவற்றின் கனஅளவு வேறுபாடும் 3328π கன செ.மீ." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the frustum height and circular end radii.", "ta": "இடைக்கண்ட உயரத்தையும் வட்ட முனைகளின் ஆரங்களையும் வாசிக்கவும்."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-3-q1': {
    understand: { en: "The vessel is made of a bowl and a cylinder with one common radius. The bowl contributes one radius to the total height.", ta: "பாத்திரம் ஒரே ஆரமுள்ள கிண்ணத்தாலும் உருளையாலும் ஆனது. மொத்த உயரத்தில் கிண்ணம் ஓர் ஆர அளவுக்குப் பங்களிக்கிறது." },
    plan: { en: "Halve the diameter and subtract the bowl's height from 13 cm. Add the sphere-half and cylinder volumes. Use 22/7 for the numerical approximation of π.", ta: "விட்டத்தைப் பாதியாக்கி, 13 செ.மீ-லிருந்து கிண்ண உயரத்தைக் கழிக்கவும். அரைக்கோள, உருளைக் கனஅளவுகளைக் கூட்டுக. π-இன் எண்ணியல் தோராயத்திற்கு 22/7 பயன்படுத்துக." },
    verify: { en: "The cylinder has volume 294π and the bowl has volume 686π/3. Their sum is 1568π/3 cubic centimetres, which is about 1642.67 under the textbook approximation.", ta: "உருளையின் கனஅளவு 294π. கிண்ணத்தின் கனஅளவு 686π/3. மொத்தம் 1568π/3 கன செ.மீ. பாடநூல் தோராயத்தின்படி அது சுமார் 1642.67." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the shared radius and cylinder height.", "ta": "பொது ஆரத்தையும் உருளை உயரத்தையும் காண்க."}}, {"indexes": [2], "marks": 1}, {"indexes": [3], "marks": 2}]
  },
  'c10-7-ex7-3-q2': {
    understand: { en: "Two equal cones occupy 2 cm each of the total length. The cones and cylinder share the same circular cross-section at each join.", ta: "இரு சமக் கூம்புகளும் மொத்த நீளத்தில் தலா 2 செ.மீ இடம் பெறுகின்றன. இணைப்புகளில் கூம்புகளுக்கும் உருளைக்கும் ஒரே வட்டக் குறுக்குவெட்டு உள்ளது." },
    plan: { en: "Find the cylinder length after subtracting both cones. Add the cylinder volume and twice one cone volume.", ta: "இரு கூம்பு நீளங்களையும் கழித்து உருளை நீளத்தைக் காண்க. உருளையின் கனஅளவுடன் ஒரு கூம்பின் கனஅளவின் இரட்டை மடங்கைக் கூட்டுக." },
    verify: { en: "The cylinder contributes 18π. Each cone adds 1.5π, so the sum is 21π cubic centimetres, or 66 using 22/7.", ta: "உருளை 18π தருகிறது. ஒவ்வொரு கூம்பும் 1.5π சேர்க்கிறது. மொத்தம் 21π கன செ.மீ, π-க்கு 22/7 பயன்படுத்தினால் 66." },
    historicalMarks: 5,
    stages: [{"indexes": [0, 1], "marks": 2, "title": {"en": "Find the shared radius and split the total length into three pieces.", "ta": "பொது ஆரத்தைக் கண்டு மொத்த நீளத்தை மூன்று பகுதிகளாகப் பிரிக்கவும்."}}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-3-q3': {
    understand: { en: "The carved cone and original cylinder have the same circular base dimensions and the same perpendicular height.", ta: "செதுக்கி நீக்கிய கூம்புக்கும் தொடக்க உருளைக்கும் ஒரே வட்ட அடி அளவுகளும் ஒரே செங்குத்து உயரமும் உள்ளன." },
    plan: { en: "Take away one third of the cylinder volume and calculate the remaining two thirds. Round once at the end.", ta: "உருளைக் கனஅளவில் மூன்றில் ஒரு பங்கைக் கழித்து மீதமுள்ள மூன்றில் இரு பங்கைக் கணக்கிடுக. இறுதியில் ஒருமுறை மட்டும் வட்டமிடுக." },
    verify: { en: "The cylinder volume at π = 22/7 is 3.696 cubic centimetres and the carved part is 1.232. Their difference is 2.464, below the rounding boundary 2.5.", ta: "π = 22/7 எனில் உருளைக் கனஅளவு 3.696 கன செ.மீ. வெட்டி நீக்கிய பகுதி 1.232. அவற்றின் வேறுபாடு 2.464; அது வட்டமிடும் எல்லை 2.5-ஐவிடக் குறைவு." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert diameter to radius and identify the shared height.", "ta": "விட்டத்தை ஆரமாக மாற்றிப் பொது உயரத்தைக் குறிக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}]
  },
  'c10-7-ex7-3-q4': {
    understand: { en: "The hemisphere and cone together are 18 cm high, the same as the cylinder. The fully submerged solid takes the place of that much water.", ta: "அரைக்கோளமும் கூம்பும் சேர்ந்து 18 செ.மீ உயரம் உடையவை. அதுவே உருளையின் உயரம். முழுவதும் மூழ்கிய திண்மத்தின் கனஅளவு நீரின் இடம்பெயர்ந்த கனஅளவாகும்." },
    plan: { en: "Add the volumes of the cone and hemisphere, measuring both with radius 6 cm.", ta: "ஆரம் 6 செ.மீ-ஐப் பயன்படுத்திக் கூம்பு மற்றும் அரைக்கோளக் கனஅளவுகளைக் கூட்டுக." },
    verify: { en: "The cylinder could hold 648π cubic centimetres of water. With the solid inside it holds 360π, so it loses 288π cubic centimetres.", ta: "உருளை 648π கன செ.மீ நீரைக் கொள்ளும். திண்மம் உள்ளே இருக்கும்போது 360π கொள்ளும். ஆகவே 288π கன செ.மீ நீர் வெளியேறும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Check how the solid fits in the upright cylinder.", "ta": "திண்மம் நிமிர்ந்த உருளைக்குள் எப்படிப் பொருந்துகிறது எனக் காண்க."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-3-q5': {
    understand: { en: "Two hemispherical ends together have the volume of a sphere. Their combined axial length is one diameter.", ta: "இரு அரைக்கோள முனைகளும் சேர்ந்து ஒரு கோளக் கனஅளவைக் கொண்டன. அவற்றின் மொத்த அச்சு நீளம் ஒரு விட்டம்." },
    plan: { en: "Subtract the diameter from the total length to find the cylindrical portion. Add the cylinder and sphere volumes in cubic millimetres.", ta: "உருளைப் பகுதியின் நீளத்தைக் காண மொத்த நீளத்திலிருந்து விட்டத்தைக் கழிக்கவும். உருளை, கோளக் கனஅளவுகளைக் கன மி.மீ அலகில் கூட்டுக." },
    verify: { en: "The cross-sectional area is 2.25π square millimetres. Relative to this area, the sphere contributes an equivalent length of 2 mm, so the total equals 2.25π times 11.", ta: "குறுக்குவெட்டுப் பரப்பு 2.25π சதுர மி.மீ. இப்பரப்புக்கு ஒப்பிடுகையில் கோளம் 2 மி.மீ இணைநீளத்தை அளிக்கிறது. ஆகவே மொத்தம் 2.25π-ஐ 11-ஆல் பெருக்கியது." },
    historicalMarks: 5,
    stages: [{"indexes": [0, 1], "marks": 2, "title": {"en": "Find the radius and the remaining cylindrical length.", "ta": "ஆரத்தையும் மீதமுள்ள உருளை நீளத்தையும் காண்க."}}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-ex7-3-q6': {
    understand: { en: "The figure shows a hemisphere of diameter equal to the cube edge. The circular contact patch of the cube top is covered.", ta: "படத்தில் அரைக்கோள விட்டம் கனசதுர விளிம்புக்குச் சமம். கனசதுர மேற்பரப்பின் வட்டத் தொடுபகுதி மறைந்துள்ளது." },
    plan: { en: "Start with the six square faces. Remove the covered circle and add the hemisphere's exposed curved surface.", ta: "ஆறு சதுர முகப் பரப்பில் தொடங்குக. மறைந்த வட்டத்தைக் கழித்து வெளிப்படும் அரைக்கோள வளைபரப்பைச் சேர்க்கவும்." },
    verify: { en: "Five complete square faces total 245 square centimetres. The exposed top corners give 10.5 and the curved hemisphere gives 77. Together they make 332.5.", ta: "ஐந்து முழுச் சதுர முகங்கள் 245 சதுர செ.மீ. மேல் முகத்தின் வெளிப்பட்ட மூலைப் பகுதிகள் 10.5, அரைக்கோள வளைபரப்பு 77. மொத்தம் 332.5." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the figure to obtain the hemisphere radius.", "ta": "படத்தைப் பயன்படுத்தி அரைக்கோள ஆரத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-ex7-3-q7-i': {
    understand: { en: "This part asks for the entire spherical surface. The containing cylinder gives context for the later comparison.", ta: "இப்பகுதி கோளத்தின் முழுப் பரப்பைக் கேட்கிறது. அதை அடக்கும் உருளை பின்னர் வரும் ஒப்பீட்டிற்கு உதவுகிறது." },
    plan: { en: "Apply the sphere surface-area formula directly to the given radius.", ta: "கொடுக்கப்பட்ட ஆரத்துக்குக் கோளப் பரப்புச் சூத்திரத்தை நேரடியாகப் பயன்படுத்துக." },
    verify: { en: "The result is four times the area of a great circle of the sphere, and that circle has radius r.", ta: "முடிவு கோளத்தின் பெருவட்டப் பரப்பின் நான்கு மடங்கு. அந்த வட்டத்தின் ஆரம் r." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the sphere surface area.", "ta": "கோளப் புறப்பரப்பை எழுதுக."}}]
  },
  'c10-7-ex7-3-q7-ii': {
    understand: { en: "A cylinder that just encloses the sphere has radius r and height equal to the sphere's diameter.", ta: "கோளத்தைச் சரியாக அடக்கும் உருளையின் ஆரம் r. அதன் உயரம் கோள விட்டத்திற்குச் சமம்." },
    plan: { en: "Unroll the curved wall to a rectangle whose sides are the cylinder circumference and the height.", ta: "உருளை வளைந்த பக்கத்தை விரிக்கும்போது கிடைக்கும் செவ்வகத்தின் பக்கங்கள் உருளைச் சுற்றளவும் உயரமும் ஆகும்." },
    verify: { en: "For radius 1, the unrolled rectangle is 2π by 2. Its area is 4π, and scaling the radius to r scales the area by r squared.", ta: "ஆரம் 1 எனில் விரிந்த செவ்வகத்தின் அளவுகள் 2π, 2. அதன் பரப்பு 4π. ஆரம் r ஆகும்போது பரப்பு r-இன் வர்க்க மடங்காகும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the cylinder dimensions from the circumscribed sphere.", "ta": "அடக்கப்பட்ட கோளத்திலிருந்து உருளையின் அளவுகளைப் பெறுக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-7-ex7-3-q7-iii': {
    understand: { en: "Compare the area found in part (i) with the curved cylinder wall in part (ii). The cylinder ends contribute no area to this comparison.", ta: "பகுதி (i)-ன் பரப்பையும் பகுதி (ii)-ன் உருளை வளைபரப்பையும் ஒப்பிடுக. இவ்வொப்பீட்டில் உருளை முனைகளின் பரப்புகள் சேராது." },
    plan: { en: "Write both areas in the same units and cancel their common positive factor.", ta: "இரு பரப்புகளையும் ஒரே அலகில் எழுதி அவற்றின் பொதுவான நேர்மக் காரணியை நீக்குக." },
    verify: { en: "Both surfaces give four times the area of the radius-r circle, so each side of the ratio reduces to one.", ta: "இரு பரப்புகளும் r ஆர வட்டப் பரப்பின் நான்கு மடங்கு. ஆகவே விகிதத்தின் இரு பக்கங்களும் ஒன்றாகச் சுருங்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Set the two calculated areas side by side.", "ta": "கணக்கிட்ட இரு பரப்புகளையும் அருகருகே எழுதுக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-7-example-7-4': {
    understand: { en: "The tunnel is open along its axis. The painted area consists of the outer and inner curved walls of the 25 m tunnel.", ta: "சுரங்கம் அதன் அச்சுத் திசையில் திறந்துள்ளது. 25 மீ நீளமுள்ள சுரங்கத்தில் உள், வெளி வளைந்த பக்கங்களே வண்ணம் பூசப்படும் பரப்புகள்." },
    plan: { en: "Find the outer radius by adding the thickness. Compute both circumferences times the tunnel length and divide the combined area by the coverage per litre.", ta: "தடிமனைக் கூட்டி வெளி ஆரத்தைக் காண்க. இரு சுற்றளவுகளையும் சுரங்க நீளத்தால் பெருக்கிக் கூட்டி, ஒரு லிட்டர் பூசும் பரப்பால் வகுக்கவும்." },
    verify: { en: "Unrolling the inner and outer walls separately gives 300π and 400π square metres. Their total is 2200 at π = 22/7, which takes 220 litres.", ta: "உள், வெளி வளைந்த பக்கங்களைத் தனித்தனியே விரித்தால் 300π, 400π சதுர மீ கிடைக்கும். π = 22/7 எனில் மொத்தம் 2200; அதற்கு 220 லிட்டர் தேவை." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the two radii and the axial length.", "ta": "இரு ஆரங்களையும் அச்சு நீளத்தையும் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-5': {
    understand: { en: "Canvas covers the curved cone. The 4 m measurement belongs to the canvas roll and the 24 m measurement is the tent's perpendicular height.", ta: "துணி கூம்பின் வளைபரப்பை மூடுகிறது. 4 மீ என்பது துணியின் அகலம். 24 மீ கூடாரத்தின் செங்குத்து உயரம்." },
    plan: { en: "Find the cone slant height using the 7 m radius and 24 m height. Then find the curved area and divide by the fabric width.", ta: "7 மீ ஆரத்தையும் 24 மீ உயரத்தையும் கொண்டு கூம்பின் சாயுயரத்தைக் காண்க. வளைபரப்பைக் கணக்கிட்டுத் துணி அகலத்தால் வகுக்கவும்." },
    verify: { en: "Seven, 24 and 25 form a right triangle. Multiplying 137.5 by 4 recovers 550 square metres, the required curved area.", ta: "7, 24, 25 ஆகியவை செங்கோண முக்கோணத்தை உருவாக்குகின்றன. 137.5-ஐ 4-ஆல் பெருக்கினால் தேவையான வளைபரப்பு 550 சதுர மீ மீண்டும் கிடைக்கிறது." },
    historicalMarks: 2,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the slant height from the axial section.", "ta": "அச்சுவழி வெட்டிலிருந்து சாயுயரத்தைக் காண்க."}}, {"indexes": [2, 3], "marks": 1}]
  },
  'c10-7-example-7-6': {
    understand: { en: "The stated area includes both the base disk and the lateral wall. The required length is the slant height.", ta: "கொடுக்கப்பட்ட பரப்பில் அடி வட்டமும் வளைந்த பக்கமும் உள்ளன. கேட்ட நீளம் சாயுயரம்." },
    plan: { en: "Factor the combined cone area using the common term πr. Divide by it and subtract the radius.", ta: "கூம்பின் மொத்தப் பரப்பில் πr-ஐப் பொதுக்காரணியாக எடுக்கவும். அதனால் வகுத்து பின்னர் ஆரத்தைக் கழிக்கவும்." },
    verify: { en: "The base area is 154 square centimetres. Removing it from 704 leaves 550. Dividing by πr = 22 gives slant height 25 cm.", ta: "அடிப்பரப்பு 154 சதுர செ.மீ. அதை 704-இலிருந்து கழித்தால் 550. πr = 22-ஆல் வகுத்தால் 25 செ.மீ சாயுயரம் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the total cone area in terms of the missing slant height.", "ta": "தெரியாத சாயுயரத்தைக் கொண்டு கூம்பின் மொத்தப் பரப்பை எழுதுக."}}, {"indexes": [1, 2], "marks": 2}]
  },
  'c10-7-example-7-7': {
    understand: { en: "The cone cavity opens across the entire top disk and its tip reaches the lower face. The remaining exposed surfaces include the curved cavity wall.", ta: "கூம்புக் குழிவு முழு மேல் வட்டத்தையும் திறக்கிறது. அதன் உச்சி கீழ் முகத்தை அடைகிறது. மீதமுள்ள வெளிப்பட்ட பரப்பில் குழிவின் வளைந்த பக்கமும் உள்ளது." },
    plan: { en: "Find the cavity slant height. Add the outside cylindrical wall, the inside conical wall and the lower circular base.", ta: "குழிவின் சாயுயரத்தைக் காண்க. வெளி உருளை வளைபரப்பு, உள் கூம்பு வளைபரப்பு, கீழ் வட்ட அடி ஆகியவற்றைக் கூட்டுக." },
    verify: { en: "The three contributions using π = 22/7 are 10.56, 5.50 and 1.54 square centimetres. Their sum is 17.60.", ta: "π = 22/7 எனில் மூன்று பரப்புப் பங்களிப்புகளும் 10.56, 5.50, 1.54 சதுர செ.மீ. அவற்றின் கூடுதல் 17.60." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the exposed surfaces from the cavity diagram.", "ta": "குழிவுப் படத்திலிருந்து வெளிப்பட்ட பரப்புகளை அடையாளம் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-example-7-8': {
    understand: { en: "The given value is the entire surface area of a sphere. The requested diameter is twice its positive radius.", ta: "கொடுக்கப்பட்டது கோளத்தின் முழுப் பரப்பு. கேட்ட விட்டம் நேர்ம ஆரத்தின் இருமடங்கு." },
    plan: { en: "Set 4π times the squared radius equal to 154. Find the radius and then double it.", ta: "4π × ஆர வர்க்கத்தை 154-க்குச் சமப்படுத்துக. ஆரத்தைக் கண்டு அதை இரட்டிப்பாக்குக." },
    verify: { en: "Using diameter directly, the surface is π times diameter squared. A diameter of 7 m gives 49π square metres, or 154 at π = 22/7.", ta: "விட்டத்தை நேரடியாகப் பயன்படுத்தினால் பரப்பு π × விட்ட வர்க்கம். 7 மீ விட்டம் 49π சதுர மீ தருகிறது. π = 22/7 எனில் அது 154." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Set up the sphere surface area in terms of radius.", "ta": "ஆரத்தைக் கொண்டு கோளப் பரப்பை அமைக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-9': {
    understand: { en: "Compare the original area at 12 cm radius with the final area at 16 cm, in that order.", ta: "12 செ.மீ ஆரத்திலுள்ள தொடக்கப் பரப்பையும் 16 செ.மீ ஆரத்திலுள்ள இறுதிப் பரப்பையும் அதே வரிசையில் ஒப்பிடுக." },
    plan: { en: "Take the quotient of the two sphere areas. Cancel 4π, simplify the radius ratio and then square it.", ta: "இரு கோளப் பரப்புகளின் விகிதத்தை எடுக்கவும். 4π-ஐ நீக்கி ஆர விகிதத்தைச் சுருக்கிய பின் வர்க்கப்படுத்துக." },
    verify: { en: "Direct squared radii 144 and 256 have greatest common divisor 16. Their ratio reduces to 9:16.", ta: "நேரடியாக ஆர வர்க்கங்கள் 144, 256. இவற்றின் மீப்பெரு பொது வகுத்தி 16. விகிதம் 9:16 ஆகச் சுருங்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Cancel the common factor in the area ratio.", "ta": "பரப்பு விகிதத்தில் பொதுக்காரணியை நீக்குக."}}, {"indexes": [1, 2], "marks": 1}]
  },
  'c10-7-example-7-10': {
    understand: { en: "The hemisphere is solid, so its exposed area is a curved surface and a flat circle. The given value is the area of that circle.", ta: "அரைக்கோளம் திடமானது. அதன் வெளிப்பரப்பில் வளைபரப்பும் தட்டை வட்டமும் உள்ளன. கொடுக்கப்பட்ட மதிப்பு அந்த வட்டத்தின் பரப்பு." },
    plan: { en: "The curved area equals twice the base area. Add one more base area to get the total.", ta: "வளைபரப்பு அடிப்பரப்பின் இருமடங்கு. மொத்தப் பரப்புக்கு மேலும் ஓர் அடிப்பரப்பைச் சேர்க்கவும்." },
    verify: { en: "Twice 1386 gives 2772 for the curved area. Adding the base once gives 4158 square metres.", ta: "1386-இன் இருமடங்கு 2772. அது வளைபரப்பு. அதனுடன் அடியை ஒருமுறை சேர்த்தால் 4158 சதுர மீ கிடைக்கும்." },
    historicalMarks: 2,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Relate total area to the given base area.", "ta": "கொடுத்த அடிப்பரப்புடன் மொத்தப் பரப்பைத் தொடர்புபடுத்துக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-7-example-7-11': {
    understand: { en: "The shell has two curved sides. Its total area includes an annular face at the opening, where the outer radius is 5 m and inner radius is 3 m.", ta: "ஓட்டிற்கு இரு வளைந்த பக்கங்கள். மொத்தப் பரப்பில் திறப்பிலுள்ள வளைய முகமும் உள்ளது. வெளி ஆரம் 5 மீ, உள் ஆரம் 3 மீ." },
    plan: { en: "Add the two hemispherical curved areas. Add the annulus area only for the total surface area.", ta: "இரு அரைக்கோள வளைபரப்புகளையும் கூட்டுக. மொத்தப் பரப்பிற்காக மட்டும் வளையப் பரப்பைச் சேர்க்கவும்." },
    verify: { en: "The curved terms add to 68π, and the annulus adds 16π. Thus the total is 84π, or 264 at π = 22/7.", ta: "வளைந்த பரப்புகளின் கூடுதல் 68π. வளையம் 16π சேர்க்கிறது. எனவே மொத்தம் 84π. π = 22/7 எனில் 264." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify both radii and the three surface regions.", "ta": "இரு ஆரங்களையும் மூன்று பரப்புப் பகுதிகளையும் அடையாளம் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-example-7-12': {
    understand: { en: "Figure 7.20 gives all three solids radius r and gives the cone and cylinder height r. Compare their curved areas in the stated order.", ta: "படம் 7.20-இல் மூன்று திண்மங்களுக்கும் ஆரம் r. கூம்புக்கும் உருளைக்கும் உயரம் r. அவற்றின் வளைபரப்புகளைச் சொல்லப்பட்ட வரிசையில் ஒப்பிடுக." },
    plan: { en: "Compute the cone slant height. Express all three areas using the common square-radius factor and simplify the ratio.", ta: "கூம்பின் சாயுயரத்தைக் கணக்கிடுக. பொது ஆர வர்க்கக் காரணியுடன் மூன்று பரப்புகளையும் எழுதி விகிதத்தைச் சுருக்குக." },
    verify: { en: "At a radius of one unit the areas are 4π, 2π and √2π. Dividing by the cone area gives 2√2, √2 and 1.", ta: "ஆரம் ஓர் அலகெனில் பரப்புகள் 4π, 2π, √2π. கூம்புப் பரப்பால் வகுத்தால் 2√2, √2, 1 கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the common radius and find the cone's slant height.", "ta": "பொது ஆரத்தைப் படித்து கூம்பின் சாயுயரத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-13': {
    understand: { en: "The slant height and both radii are known. The request is for the side wall's curved area.", ta: "சாயுயரமும் இரு ஆரங்களும் தெரியும். கேட்டது பக்கத்தின் வளைபரப்பு." },
    plan: { en: "Multiply the sum of the radii by the slant height and by π to obtain the curved area.", ta: "ஆரங்களின் கூடுதலைச் சாயுயரத்தாலும் π-ஆலும் பெருக்கி வளைபரப்பைப் பெறுக." },
    verify: { en: "The circular circumferences are 8π and 2π. Their mean is 5π, which times the slant length 5 gives 25π square centimetres.", ta: "வட்டச் சுற்றளவுகள் 8π, 2π. அவற்றின் சராசரி 5π. அதைச் சாயுயரம் 5-ஆல் பெருக்கினால் 25π சதுர செ.மீ கிடைக்கும்." },
    historicalMarks: 2,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the lateral-area formula with both end radii.", "ta": "இரு முனை ஆரங்களுடன் வளைபரப்புச் சூத்திரத்தை எழுதுக."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-7-example-7-14': {
    understand: { en: "The bucket is open at the wider end. Total surface area includes the curved wall and the smaller bottom disk.", ta: "வாளி அகலமான முனையில் திறந்துள்ளது. மொத்தப் பரப்பில் வளைந்த பக்கமும் சிறிய கீழ் வட்டமும் உள்ளன." },
    plan: { en: "Convert the two diameters into radii. Use their difference and the 4 m height for the slant height, then calculate wall area and add the bottom.", ta: "இரு விட்டங்களையும் ஆரங்களாக மாற்றுக. அவற்றின் வேறுபாட்டையும் 4 மீ உயரத்தையும் கொண்டு சாயுயரத்தைக் காண்க. பின் வளைபரப்பைக் கணக்கிட்டு கீழ் வட்டத்தைச் சேர்க்கவும்." },
    verify: { en: "The radius difference, height and slant height form a 3–4–5 triangle. The bottom adds 4π to the wall's 35π, giving 39π square metres.", ta: "ஆர வேறுபாடு, உயரம், சாயுயரம் ஆகியவை 3–4–5 முக்கோணத்தை உருவாக்குகின்றன. வளைபரப்பு 35π உடன் அடியின் 4π சேர்ந்து 39π சதுர மீ கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find both radii before using the height triangle.", "ta": "உயர முக்கோணத்தைப் பயன்படுத்துமுன் இரு ஆரங்களையும் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}]
  },
  'c10-7-example-7-15': {
    understand: { en: "The base area is already given in square metres. Multiply it by the perpendicular height in metres.", ta: "அடிப்பரப்பு ஏற்கெனவே சதுர மீட்டரில் தரப்பட்டுள்ளது. அதை மீட்டரிலுள்ள செங்குத்து உயரத்தால் பெருக்குக." },
    plan: { en: "Use base area times height for a cylinder, keeping the units as area times length.", ta: "உருளைக்கான அடிப்பரப்பு × உயரம் சூத்திரத்தைப் பயன்படுத்துக. அலகு பரப்பு × நீளம் ஆகும்." },
    verify: { en: "Two slices, each 1 m thick with cross-sectional area 250 square metres, occupy 250 cubic metres each. Together they give 500 cubic metres.", ta: "தலா 1 மீ தடிமனும் 250 சதுர மீ குறுக்குவெட்டும் கொண்ட இரு அடுக்குகளின் கனஅளவு தலா 250 கன மீ. சேர்த்து 500 கன மீ." },
    historicalMarks: 2,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Choose the area-times-height formula.", "ta": "அடிப்பரப்பு மடங்கு உயரம் சூத்திரத்தைத் தேர்ந்தெடுக்கவும்."}}, {"indexes": [1], "marks": 1}]
  },
  'c10-7-example-7-16': {
    understand: { en: "The capacity is given in litres, but the diameter is in metres. Convert capacity to cubic metres and then find the radius.", ta: "கொள்ளளவு லிட்டரில் கொடுக்கப்பட்டுள்ளது; விட்டம் மீட்டரில் உள்ளது. கொள்ளளவைக் கன மீட்டராக மாற்றிப் பின்னர் ஆரத்தைக் காண்க." },
    plan: { en: "Calculate the base area with π = 22/7. Divide the capacity by that area to obtain the height.", ta: "π = 22/7 கொண்டு அடிப்பரப்பைக் கணக்கிடுக. கொள்ளளவை அந்தப் பரப்பால் வகுத்து உயரத்தைப் பெறுக." },
    verify: { en: "A base area of 38.5 square metres times 28 m gives 1078 cubic metres. Converting back gives 1,078,000 litres.", ta: "38.5 சதுர மீ அடிப்பரப்பை 28 மீ-ஆல் பெருக்கினால் 1078 கன மீ. மீண்டும் மாற்றினால் 1,078,000 லிட்டர் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert capacity and diameter to the units needed for volume.", "ta": "கொள்ளளவையும் விட்டத்தையும் கனஅளவு கணக்குக்குத் தேவையான அலகுகளுக்கு மாற்றுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-example-7-17': {
    understand: { en: "The hollow part contains no iron. The metal occupies an annular cross-section of constant size over the height.", ta: "உள்ளீடற்ற பகுதியில் இரும்பு இல்லை. மாறாத அளவுள்ள வளையக் குறுக்குவெட்டுடன் உலோகம் உயரம் முழுவதும் உள்ளது." },
    plan: { en: "Subtract the inner disk area from the outer disk area and multiply by 9 cm. Use the given radii directly.", ta: "வெளி வட்டப் பரப்பிலிருந்து உள் வட்டப் பரப்பைக் கழித்து 9 செ.மீ-ஆல் பெருக்குக. கொடுத்த ஆரங்களை நேரடியாகப் பயன்படுத்துக." },
    verify: { en: "Factor the area difference as π times the radius sum 49 times the radius difference 7. Multiplying by 9 and taking π = 22/7 gives 9702.", ta: "பரப்பு வேறுபாட்டை π × ஆரக் கூடுதல் 49 × ஆர வேறுபாடு 7 எனக் காரணிப்படுத்துக. 9-ஆல் பெருக்கி π = 22/7 எடுத்தால் 9702 கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write the annular area and the volume formula.", "ta": "வளையப் பரப்பையும் கனஅளவுச் சூத்திரத்தையும் எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-18': {
    understand: { en: "In Fig. 7.27 the given horizontal measures are diameters. B has triple A's radius and one third of A's height.", ta: "படம் 7.27-இல் கொடுத்த கிடைத்தள அளவுகள் விட்டங்கள். B-ன் ஆரம் A-ன் மும்மடங்கு; உயரம் A-ன் உயரத்தில் மூன்றில் ஒரு பங்கு." },
    plan: { en: "Compute both volumes and whole surface areas separately. Compare each pair, then write the volume ratio in the order A to B.", ta: "இரு கனஅளவுகளையும் மொத்தப் புறப்பரப்புகளையும் தனித்தனியாகக் கணக்கிடுக. ஒவ்வொரு சோடியையும் ஒப்பிட்டு A முதல் B வரிசையில் கனஅளவு விகிதத்தை எழுதுக." },
    verify: { en: "B's base area is nine times A's and its height is one third, giving three times the volume. The curved areas are equal because radius times height is the same, but B's two ends have larger total area.", ta: "B-ன் அடிப்பரப்பு A-ன் ஒன்பது மடங்கு; உயரம் மூன்றில் ஒரு பங்கு. அதனால் கனஅளவு மூன்று மடங்கு. ஆரம் × உயரம் சமம் என்பதால் வளைபரப்புகள் சமம். B-ன் இரு முனைகளின் பரப்புக் கூடுதல் அதிகம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the diameters and heights from the figure.", "ta": "படத்திலிருந்து விட்டங்களையும் உயரங்களையும் வாசிக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-example-7-19': {
    understand: { en: "The volume and height are known. The unknown radius is positive, so use the positive square root after finding its square.", ta: "கனஅளவும் உயரமும் தெரியும். தெரியாத ஆரம் நேர்மம். எனவே அதன் வர்க்கத்தைக் கண்ட பின் நேர்ம வர்க்கமூலத்தை எடுக்கவும்." },
    plan: { en: "Rearrange the cone volume formula to isolate radius squared and substitute the given values.", ta: "ஆர வர்க்கத்தைத் தனியாக்கும்படி கூம்புக் கனஅளவுச் சூத்திரத்தை மாற்றிக் கொடுத்த மதிப்புகளைப் பிரதியிடுக." },
    verify: { en: "One third of the height is 8 cm. A radius of 21 cm gives base area 1386 square centimetres at π = 22/7, and 1386 times 8 is 11088.", ta: "உயரத்தின் மூன்றில் ஒரு பங்கு 8 செ.மீ. π = 22/7 எனில் 21 செ.மீ ஆரத்திற்கு அடிப்பரப்பு 1386 சதுர செ.மீ. 1386 × 8 = 11088." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Set up the equation for the cone's volume.", "ta": "கூம்பின் கனஅளவுக்கான சமன்பாட்டை அமைக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-example-7-20': {
    understand: { en: "The order is cone one then cone two. The second cone has twice the height of the first, so the height ratio is one half.", ta: "முதல் கூம்பு, இரண்டாம் கூம்பு என்ற வரிசை. இரண்டாம் கூம்பின் உயரம் முதலின் இருமடங்கு என்பதால் உயர விகிதம் அரை." },
    plan: { en: "Divide the volume ratio by the height ratio to obtain the squared radius ratio. Then take the positive square root.", ta: "வர்க்க ஆர விகிதத்தைப் பெறக் கனஅளவு விகிதத்தை உயர விகிதத்தால் வகுக்கவும். பிறகு நேர்ம வர்க்கமூலத்தை எடுக்கவும்." },
    verify: { en: "Choose radii 2 and √3 and heights 1 and 2 in matching order. The volume factors are 4 and 6, reducing to the given 2:3.", ta: "அதே வரிசையில் ஆரங்கள் 2, √3 மற்றும் உயரங்கள் 1, 2 என எடுத்துக்கொள்க. கனஅளவுக் காரணிகள் 4, 6. அவை கொடுத்த 2:3 ஆகச் சுருங்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the ordered ratio of the two heights.", "ta": "இரு உயரங்களின் வரிசை விகிதத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-21': {
    understand: { en: "The requested radius belongs to the carved hemisphere, whose volume is two thirds of the original volume.", ta: "கேட்ட ஆரம் வெட்டியெடுத்த அரைக்கோளத்திற்கு உரியது. அதன் கனஅளவு தொடக்க அளவின் மூன்றில் இரு பங்கு." },
    plan: { en: "Find the smaller volume and set it equal to the hemisphere formula. Isolate the radius cube and take the cube root.", ta: "சிறிய கனஅளவைக் கண்டு அதை அரைக்கோளச் சூத்திரத்துக்குச் சமப்படுத்துக. ஆரத்தின் கனத்தைத் தனியாக்கிக் கனமூலம் எடுக்கவும்." },
    verify: { en: "At radius 21 cm the hemisphere volume at π = 22/7 is 19404 cubic centimetres. This is exactly two thirds of 29106.", ta: "ஆரம் 21 செ.மீ, π = 22/7 எனில் அரைக்கோளக் கனஅளவு 19404 கன செ.மீ. இது சரியாக 29106-இன் மூன்றில் இரு பங்கு." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Calculate the volume of the carved hemisphere.", "ta": "வெட்டி எடுத்த அரைக்கோளத்தின் கனஅளவைக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-22': {
    understand: { en: "The density in the question is in grams per cubic centimetre. Convert the thickness to centimetres and find only the metal volume.", ta: "கேள்வியில் அடர்த்தி ஒரு கன செ.மீ-க்கு கிராமில் தரப்பட்டுள்ளது. தடிமனைச் செ.மீ-க்கு மாற்றி உலோகக் கனஅளவை மட்டும் காண்க." },
    plan: { en: "Subtract the inner sphere volume from the outer volume. Multiply by the stated density before rounding the final result.", ta: "வெளிக் கோளக் கனஅளவிலிருந்து உள் கோளக் கனஅளவைக் கழிக்கவும். இறுதி விடையை வட்டமிடுவதற்கு முன் கொடுத்த அடர்த்தியால் பெருக்குக." },
    verify: { en: "Factor the difference of cubes as 0.1 times the sum 50.41 + 49.7 + 49 = 149.11. It is 14.911. Keeping this precision gives 1080.98 g. Both printed solutions report 1080.90 g after rounding earlier.", ta: "கனங்களின் வேறுபாட்டை 0.1 × (50.41 + 49.7 + 49) எனக் காரணிப்படுத்தினால் 14.911. இந்தத் துல்லியத்தைக் காத்தால் 1080.98 கிராம். இரு பாடநூல் தீர்வுகளும் முன்கூட்டிய வட்டமிடலால் 1080.90 கிராம் எனத் தருகின்றன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the inner and outer radii using the given thickness.", "ta": "கொடுத்த தடிமனால் உள், வெளி ஆரங்களைக் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-example-7-23': {
    understand: { en: "The 45 cm is the perpendicular distance between the circular ends. The radii are 28 and 7 cm.", ta: "45 செ.மீ என்பது வட்ட முனைகளுக்கிடையேயான செங்குத்துத் தொலைவு. ஆரங்கள் 28, 7 செ.மீ." },
    plan: { en: "Calculate the sum of the two squared radii and their product. Multiply by one third of π times the perpendicular height.", ta: "இரு ஆர வர்க்கங்களையும் அவற்றின் பெருக்கலையும் கூட்டுக. அதை π × செங்குத்து உயரத்தின் மூன்றில் ஒரு பங்கால் பெருக்குக." },
    verify: { en: "Extending the sides gives similar cones with heights 60 and 15 cm. Subtracting their volumes gives 15435π cubic centimetres, or 48510 at π = 22/7.", ta: "பக்கங்களை நீட்டித்தால் 60, 15 செ.மீ உயரங்களுடைய வடிவொத்த கூம்புகள் கிடைக்கும். கனஅளவுகளைக் கழித்தால் 15435π கன செ.மீ. π = 22/7 எனில் 48510." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the end radii and perpendicular height from the diagram.", "ta": "படத்திலிருந்து முனை ஆரங்களையும் செங்குத்து உயரத்தையும் வாசிக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-example-7-24': {
    understand: { en: "The hemisphere contributes one radius to the toy's height. The joining disk is internal, and the cylinder's lower disk is exposed.", ta: "பொம்மை உயரத்திற்கு அரைக்கோளம் ஓர் ஆர அளவு தருகிறது. இணையும் வட்டம் உள்ளே உள்ளது. உருளையின் கீழ் வட்டம் வெளிப்பட்டது." },
    plan: { en: "Subtract the hemisphere height from 25 cm. Add the cylinder wall, hemisphere curved surface and one base disk.", ta: "25 செ.மீ-லிருந்து அரைக்கோள உயரத்தைக் கழிக்கவும். உருளை வளைபரப்பு, அரைக்கோள வளைபரப்பு மற்றும் ஓர் அடி வட்டத்தைக் கூட்டுக." },
    verify: { en: "The three area terms are 228π, 72π and 36π square centimetres. Their total is 336π, which gives 1056 using π = 22/7.", ta: "மூன்று பரப்புகள் 228π, 72π, 36π சதுர செ.மீ. மொத்தம் 336π. π = 22/7 எனில் 1056." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Read the radius and split the total height.", "ta": "ஆரத்தைப் படித்து மொத்த உயரத்தைப் பிரிக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  },
  'c10-7-example-7-25': {
    understand: { en: "The half-cylinder runs along the 30 cm length. Its diameter is the 15 cm width of the cuboid, so its radius is 7.5 cm.", ta: "அரை உருளை 30 செ.மீ நீளத் திசையில் உள்ளது. அதன் விட்டம் கனச்செவ்வகத்தின் 15 செ.மீ அகலம். எனவே ஆரம் 7.5 செ.மீ." },
    plan: { en: "Find the cuboid volume and half the volume of a cylinder with radius 7.5 cm and length 30 cm. Add them before rounding.", ta: "கனச்செவ்வகக் கனஅளவையும் 7.5 செ.மீ ஆரம், 30 செ.மீ நீளமுள்ள உருளைக் கனஅளவின் பாதியையும் காண்க. வட்டமிடுவதற்கு முன் கூட்டுக." },
    verify: { en: "An alternative calculation takes the rectangular and semicircular areas in the end view, then multiplies their sum by the same 30 cm length.", ta: "மாற்றுக் கணக்கில் முனைப் பார்வையில் செவ்வக, அரைவட்டப் பரப்புகளைக் கண்டு அவற்றின் கூடுதலை அதே 30 செ.மீ நீளத்தால் பெருக்கலாம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the dimensions of the two parts from Fig. 7.39.", "ta": "படம் 7.39-லிருந்து இரு பகுதிகளின் அளவுகளையும் அடையாளம் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-example-7-26': {
    understand: { en: "The floor area and air volume are per person. The cylinder and cone share the full 150-person floor area as their base area.", ta: "தரைப்பரப்பும் காற்றுக் கனஅளவும் ஒருவருக்கானவை. உருளைக்கும் கூம்புக்கும் 150 பேரின் முழுத் தரைப்பரப்பே பொது அடிப்பரப்பு." },
    plan: { en: "Multiply both requirements by 150. Subtract the cylindrical volume from the required total, then solve for the cone height.", ta: "இரு தேவைகளையும் 150-ஆல் பெருக்குக. தேவைப்படும் மொத்தத்திலிருந்து உருளைக் கனஅளவைக் கழித்துப் பின்னர் கூம்பு உயரத்தைக் காண்க." },
    verify: { en: "The cylinder contributes 4800 cubic metres. A 6 m cone on the 600-square-metre base contributes 1200, bringing the total to 6000.", ta: "உருளை 4800 கன மீ தருகிறது. 600 சதுர மீ அடியிலுள்ள 6 மீ கூம்பு 1200 தருகிறது. மொத்தம் 6000 கன மீ ஆகிறது." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Compute the full floor area and air volume required.", "ta": "தேவையான முழுத் தரைப்பரப்பையும் காற்றுக் கனஅளவையும் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-27': {
    understand: { en: "Both ends of the funnel are open. The required outside area comprises the frustum wall and cylindrical wall.", ta: "புனலின் இரு முனைகளும் திறந்துள்ளன. கேட்ட வெளிப்பரப்பு இடைக்கண்ட வளைந்த பக்கமும் உருளை வளைந்த பக்கமும் சேர்ந்தது." },
    plan: { en: "Find the frustum's perpendicular height and end radii, then its slant height. Compute and add the two lateral areas.", ta: "இடைக்கண்டத்தின் செங்குத்து உயரம், முனை ஆரங்கள், சாயுயரம் ஆகியவற்றைக் காண்க. இரு வளைபரப்புகளையும் கணக்கிட்டுக் கூட்டுக." },
    verify: { en: "The frustum contributes 180π and the lower tube 144π. At π = 22/7 the sum is exactly 7128/7 and conventionally rounds to 1018.29. Both printed solutions show 1018.28.", ta: "இடைக்கண்டம் 180π, கீழ்க்குழாய் 144π தருகின்றன. π = 22/7 எனில் கூடுதல் சரியாக 7128/7. வழக்கமான வட்டமிடலில் 1018.29. இரு அச்சுத் தீர்வுகளிலும் 1018.28 உள்ளது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the frustum height and both radii.", "ta": "இடைக்கண்ட உயரத்தையும் இரு ஆரங்களையும் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-7-example-7-28': {
    understand: { en: "The hole's opening occupies a disk of diameter equal to the cube edge. Its inner curved surface is newly exposed.", ta: "குழிவின் திறப்பு கனசதுர விளிம்புக்குச் சம விட்டமுள்ள வட்டம். அதன் உள் வளைந்த பரப்பு புதிதாக வெளிப்படுகிறது." },
    plan: { en: "Begin with the six square faces. Subtract the removed disk and add the inner hemisphere's curved surface.", ta: "ஆறு சதுர முகங்களின் பரப்புடன் தொடங்குக. நீக்கப்பட்ட வட்டத்தைக் கழித்து உள் அரைக்கோள வளைபரப்பைச் சேர்க்கவும்." },
    verify: { en: "For side length 2 the cube area is 24 and the opening radius is one. The new surface adds a net π, giving 24 + π, consistent with the general expression.", ta: "பக்க நீளம் 2 எனில் கனசதுரப் பரப்பு 24, திறப்பு ஆரம் ஒன்று. நிகரப் புதிய பரப்பு π. எனவே 24 + π கிடைக்கிறது. அது பொதுக் கோவையுடன் பொருந்தும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Express the cavity radius in terms of the cube edge.", "ta": "கனசதுர விளிம்பால் குழிவு ஆரத்தை எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-29': {
    understand: { en: "The same metal is recast without changing its volume. Each small sphere has a radius of 2 cm.", ta: "அதே உலோகம் கனஅளவு மாறாமல் மறுவார்ப்பு செய்யப்படுகிறது. ஒவ்வொரு சிறிய கோளத்தின் ஆரம் 2 செ.மீ." },
    plan: { en: "Equate the starting sphere volume to the number of small spheres times one small volume. Cancel the common sphere factor and solve.", ta: "தொடக்கக் கோளக் கனஅளவைச் சிறிய கோளங்களின் எண்ணிக்கை × ஒரு சிறிய கோளக் கனஅளவுடன் சமப்படுத்துக. பொது கோளக் காரணியை நீக்கித் தீர்க்கவும்." },
    verify: { en: "The radius scale from small to large is eight. Cubing the scale gives the volume multiplier 512, exactly the number of small spheres.", ta: "சிறிய கோளத்திலிருந்து பெரிய கோளத்திற்கான ஆரக் காரணி எட்டு. அதைக் கனப்படுத்தினால் கனஅளவுக் காரணி 512. அதுவே சிறிய கோளங்களின் எண்ணிக்கை." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Write conservation of volume for the metal spheres.", "ta": "உலோகக் கோளங்களுக்குக் கனஅளவு மாறாமையை எழுதுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-7-example-7-30': {
    understand: { en: "The reshaped clay keeps its volume and its base radius. The value of the radius cancels.", ta: "மாற்றியமைத்த களிமண்ணின் கனஅளவும் அடி ஆரமும் மாறாது. ஆரத்தின் மதிப்பு பொதுக்காரணியாக நீங்கும்." },
    plan: { en: "Set the cone and cylinder volumes equal. Cancel their positive common base area and divide the cone height by three.", ta: "கூம்பு, உருளைக் கனஅளவுகளைச் சமப்படுத்துக. அவற்றின் நேர்மப் பொது அடிப்பரப்பை நீக்கிக் கூம்பு உயரத்தை மூன்றால் வகுக்கவும்." },
    verify: { en: "With any shared base area, a cylinder of height 8 occupies exactly the volume of a cone of height 24, since one third of 24 is 8.", ta: "எந்தப் பொது அடிப்பரப்பிலும் 8 உயர உருளையின் கனஅளவு 24 உயரக் கூம்பின் கனஅளவுக்குச் சமம். ஏனெனில் 24-இன் மூன்றில் ஒரு பங்கு 8." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Equate the two volumes using the same base area.", "ta": "ஒரே அடிப்பரப்பைப் பயன்படுத்தி இரு கனஅளவுகளையும் சமப்படுத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-7-example-7-31': {
    understand: { en: "Each serving fills a cone and a hemispherical cap with the same base radius. The supply occupies the full cylinder.", ta: "ஒவ்வொரு பரிமாறலும் ஒரே அடி ஆரமுள்ள கூம்பையும் அரைக்கோள மூடியையும் நிரப்புகிறது. மொத்தப் பனிக்கூழ் முழு உருளையை நிரப்புகிறது." },
    plan: { en: "Find the cylinder capacity and the volume of one complete serving. Divide the first by the second, cancelling π.", ta: "உருளைக் கொள்ளளவையும் ஒரு முழுப் பரிமாறலின் கனஅளவையும் காண்க. முதலை இரண்டாவதால் வகுத்து π-ஐ நீக்குக." },
    verify: { en: "Twelve servings use 12 × 27π in the cones and 12 × 18π in the caps. This equals 540π, so the cylinder is emptied exactly.", ta: "12 பரிமாறல்களில் கூம்புகள் 12 × 27π, மூடிகள் 12 × 18π கனஅளவு எடுக்கும். மொத்தம் 540π. ஆகவே உருளை சரியாகக் காலியாகும்." },
    historicalMarks: 5,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Calculate the capacity of the cylindrical container.", "ta": "உருளைக் கொள்கலனின் கொள்ளளவைக் கணக்கிடுக."}}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 2}]
  }
};
