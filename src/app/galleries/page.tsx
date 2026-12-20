'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

// Event write-ups shown above a gallery's photos. The first line is the title.
const airsoftOct2026Description = `פיטר פן איירסופט: לא AIR ולא SOFT, אבל הרבה אאוץ׳!

חברי פיטר פן גילו שהגיל הוא רק מספר, במיוחד כשהכדוריות הלבנות מתחילות לעוף ואתה מגלה שהגוף שלך כבר לא בן 20, אבל עדיין מתעקש להסתער כאילו אנחנו במבצע אנטבה.

לפני שיצאנו לקרב, העמסנו שווארמה פרגיות, חומוס, סחוג, סלט וצ׳יפס לפנים. כי אם כבר הולכים לחטוף, לפחות שהקיבה תהיה מוכנה לקרב.

אדיר נשא נאום תודה מרגש בסוף הארוחה וכמעט סגר את האירוע עוד לפני שנורתה ירייה אחת. למזלו, יוסי נכנס לפעולה, הלביש אותו בשכפ״ץ, קסדה ונייר מטבח לבן תלוי מקדימה. לא ברור אם זה היה ציוד מגן, סינר של שף או דגל לבן של כניעה מוקדמת. בכל מקרה, אדיר עבר ממצב ״שבע ועייף״ למצב ״מוכן לקרב, בערך״.

מומי מינה את עצמו למתעד הצה״לי הרשמי, התמקם במגדל הפיקוח עם מצלמה וחיוך של מי שיודע משהו שאנחנו לא יודעים.

קיבלנו תדריך זריז שהיה כל כך ברור, שאחרי שסיימנו אותו היינו צריכים תדריך נוסף כדי להבין מה היה בתדריך הראשון.
המשכנו בניסיון נואש לברר מה מטרת המשחק, איך מנצחים ומתי יודעים שהקרב הסתיים. התשובות היו כל כך מסווגות, שעד לרגע זה גם השב״כ לא הצליח לפענח אותן.

התחלקנו לשתי קבוצות: הקבוצה הירוקה נגד הקבוצה הירוקה יותר …
ואז התחילה החגיגה: יריות לכל הכיוונים, הסתערויות, נסיגות טקטיות ובעיקר ירי דו־צדדי. היו רגעים שלא היה ברור מי נגד מי, אבל היה ברור שכולם נגד כולם.

אבי, שבמשך כל האירוע זעק שאסור לירות באוטומט, מצא את עצמו עם האצבע תקועה על ההדק במצב אוטומטי. כנראה שברגע האמת האצבע החליטה שהפקודות הן בגדר המלצה בלבד.

מסקנה: בפעם הבאה אבי יהיה אחראי על התדריך, בתנאי שמישהו אחר ייקח לו את הנשק.

כמו כן חייבים לעבוד קצת על האמינות בקבוצה. היו כאלה שחטפו מטחים של כדוריות, חטפו עוד כמה, הסתובבו כאילו לא קרה כלום והמשיכו להסתער. חתולים עם תשע נשמות נראו לידם כמו חובבנים.
אולי צריך להוסיף לתקנון פיטר פן סעיף חדש: מי שנפגע חייב להודות בזה, או לפחות להפסיק לטעון שזו הייתה רק רוח קלה.

וכמובן, מולדבסקי בחר בדרך עצמאית והשתתף לבדו בפיינטבול. בזמן שכולנו ניסינו להבין מי יורה על מי, הוא ניהל מלחמה פרטית משלו.

חזרנו הביתה מרוצים, מחויכים ועם כמה סימנים כחולים למזכרת. מי ניצח? לא ברור. מי הפסיד? כנראה העור שלנו. ומה הייתה המטרה? נשאיר את זה לחקירת ועדת פיטר פן. אבל דבר אחד בטוח: כולם יצאו גיבורים, לפחות עד שהגיעו למקלחת.

ורק דבר אחד העיב על הניצחון הגדול של הערב: לא סגרנו את הארוחה עם קפה עם הל ובבקה שוקולד!

לחיי החברות, הצחוקים, הכדוריות הלבנות והגברים שמסרבים להתבגר אבל מוכנים להיפגע בשביל עוד ערב של פיטר פן!

תודות למארגנים שולי ויוסי צמד חמד, צוות לעניין!`;

// Define the gallery structure based on the actual folder structure
const galleryData = {
  2026: [
    { name: 'מרוץ סוסים - דצמבר 2026', folder: 'מרוץ סוסים - דצמבר 2026' },
    { name: 'Westgate River Ranch Resort & Rodeo - נובמבר 2026', folder: 'Westgate River Ranch Resort & Rodeo - נובמבר 2026' },
    { name: 'Airsoft - אוקטובר 2026', folder: 'Airsoft - אוקטובר 2026', description: airsoftOct2026Description },
    { name: 'קורס הכנת קפה - ספטמבר 2026', folder: 'קורס הכנת קפה - ספטמבר 2026' },
    { name: "טיול ג'יפים - אוגוסט 2026", folder: "טיול ג'יפים - אוגוסט 2026", youtubeId: 'LNzRRVQOLhQ' },
    { name: 'ערב קפוא אצל ספי - אוגוסט 2026', folder: 'ערב קפוא אצל ספי - אוגוסט 2026' },
    { name: 'גמר מונדיאל - יולי 2026', folder: 'גמר מונדיאל - יולי 2026' },
    { name: 'חפלה בבריכה - יוני 2026', folder: 'חפלה בבריכה - יוני 2026' },
    { name: 'יום כייף בים - מאי 2026', folder: 'יום כייף בים - מאי 2026' },
    { name: 'שייט - אפריל 2026', folder: 'שייט - אפריל 2026' },
    { name: 'ערב פיצה ויין - מרץ 2026', folder: 'ערב פיצה ויין - מרץ 2026' },
    { name: 'קומזיץ אצל ספי - פברואר 2026', folder: 'קומזיץ אצל ספי - פברואר 2026' },
  ],
  2025: [
    { name: 'Shooting Range - דצמבר 2025', folder: 'Shooting Range - דצמבר 2025' },
    { name: 'הרמת כוסית לראש השנה - ספטמבר 2025', folder: 'הרמת כוסית לראש השנה - ספטמבר 2025' },
    { name: 'חיפוש המטמון - אוגוסט 2025', folder: 'חיפוש המטמון - אוגוסט 2025' },
    { name: 'אופניים, על האש, פוקר - נובמבר 2025', folder: 'אופניים, על האש, פוקר - נובמבר 2025', videosUrl: 'https://drive.google.com/drive/folders/14u2MHcTobMddsO2zEJHFXVyFtk1SlF6W?usp=sharing' },
    { name: 'Top Golf - אוקטובר 2025', folder: 'Top Golf - אוקטובר 2025', videosUrl: 'https://drive.google.com/drive/folders/1xOVjcZc9z0E5MF3cxplfWI2z73Xr5K1b?usp=sharing' },
    { name: 'סרט בורקס - מאי 2025', folder: 'סרט בורקס - מאי 2025' },
    { name: 'Karting - April 26th, 2025', folder: 'Karting - April 26th, 2025' },
    { name: 'שייט - מרץ 2025', folder: 'שייט - מרץ 2025' },
    { name: 'Orlando - January 2025', folder: 'Orlando - January 2025' }
  ],
  2024: [
    { name: 'פיינטבול - דצמבר 2024', folder: 'פיינטבול - דצמבר 2024' },
    { name: 'מסעדת JZ - אוקטובר 2024', folder: 'מסעדת JZ - אוקטובר 2024' },
    { name: 'ערב ציור - יולי 2024', folder: 'ערב ציור - יולי 2024' },
    { name: 'עצמאות - מאי 2024', folder: 'עצמאות - מאי 2024' },
    { name: 'לילה בחווה - אפריל 2024', folder: 'לילה בחווה - אפריל 2024' },
    { name: 'טרקטורונים - מרץ 2024', folder: 'טרקטורונים - מרץ 2024' },
    { name: 'על האש בפארק - פברואר 2024', folder: 'על האש בפארק - פברואר 2024' },
    { name: 'שישי ישראלי - ינואר 2024', folder: 'שישי ישראלי - ינואר 2024' }
  ],
  2023: [
    { name: 'חנוכה 2023', folder: 'חנוכה 2023' },
    { name: 'טופ גולף - אוגוסט 2023', folder: 'טופ גולף - אוגוסט 2023' },
    { name: 'טעימות וויסקי - ספטמבר 2023', folder: 'טעימות וויסקי - ספטמבר 2023' },
    { name: 'מסיבת בריכה - מאי 2023', folder: 'מסיבת בריכה - מאי 2023' },
    { name: 'ספא 2023', folder: 'ספא 2023' }
  ],
  2022: [
    { name: 'באולינג - יולי 2022', folder: 'באולינג - יולי 2022' },
    { name: 'גמר מונדיאל - דצמבר 2022', folder: 'גמר מונדיאל - דצמבר 2022' },
    { name: 'זריקת גרזנים - ינואר 2022', folder: 'זריקת גרזנים - ינואר 2022' },
    { name: 'מסעדה יוונית - 2022', folder: 'מסעדה יוונית - 2022' },
    { name: 'ערב זוגות - מאי 2022', folder: 'ערב זוגות - מאי 2022' }
  ],
  2021: [
    { name: 'שייט - אוקטובר 2021', folder: 'שייט - אוקטובר 2021' }
  ]
};

interface PhotoData {
  name: string;
  url: string;
  type?: 'image' | 'video';
}

export default function GalleriesPage() {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const years = Object.keys(galleryData).map(Number).sort((a, b) => b - a); // Sort years descending
  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;
  const currentGalleryEvent = selectedYear && selectedEvent
    ? galleryData[selectedYear as keyof typeof galleryData]?.find((e) => e.folder === selectedEvent)
    : undefined;
  const youtubeId = currentGalleryEvent && 'youtubeId' in currentGalleryEvent ? (currentGalleryEvent as any).youtubeId as string : null;

  const showPrevPhoto = () => {
    setSelectedIndex((prev) => (prev === null ? prev : (prev - 1 + photos.length) % photos.length));
  };

  const showNextPhoto = () => {
    setSelectedIndex((prev) => (prev === null ? prev : (prev + 1) % photos.length));
  };

  // Keyboard navigation and background scroll lock while the photo modal is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      else if (e.key === 'ArrowLeft') showPrevPhoto();
      else if (e.key === 'ArrowRight') showNextPhoto();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedIndex, photos.length]);

  useEffect(() => {
    if (selectedEvent && selectedYear) {
      fetchPhotos();
    }
  }, [selectedEvent, selectedYear]);

  const fetchPhotos = async () => {
    if (!selectedEvent || !selectedYear) return;
    
    setLoadingPhotos(true);
    try {
      const response = await fetch(`/api/photos?year=${selectedYear}&event=${encodeURIComponent(selectedEvent)}`);
      const data = await response.json();
      
      if (data.success) {
        setPhotos(data.images || []);
      } else {
        setPhotos([]);
      }
    } catch (error) {
      console.error('Error fetching photos:', error);
      setPhotos([]);
    } finally {
      setLoadingPhotos(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #a7f3d0 0%, #fef3c7 25%, #bbf7d0 50%, #fde68a 75%, #86efac 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 15s ease infinite',
      padding: '2rem'
    }}>
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes textShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '2rem', animation: 'bounce 2s infinite' }}>
            📸✨🎭
          </div>
          <h1 style={{ 
            fontSize: 'clamp(2rem, 6vw, 3.5rem)', 
            fontWeight: 'bold', 
            marginBottom: '1.5rem',
            background: 'linear-gradient(45deg, #10b981, #fbbf24, #34d399, #f59e0b, #22d3ee)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundSize: '300% 300%',
            animation: 'textShimmer 3s ease-in-out infinite'
          }}>
            📸 תמונות מאירועים
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
            מסע בזמן דרך השנים - צפו בכל האירועים המיוחדים שלנו מאורגנים לפי שנים
          </p>
        </div>

        {/* Year Selection */}
        {!selectedYear && (
          <div>
            <h2 style={{ 
              textAlign: 'center', 
              fontSize: '2rem', 
              marginBottom: '3rem',
              color: '#1f2937',
              fontWeight: 'bold'
            }}>
              🗓️ בחרו שנה לצפייה
            </h2>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
              gap: '2rem',
              marginBottom: '3rem'
            }}>
              {years.map((year) => (
                <div
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '20px',
                    padding: '2rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                    backdropFilter: 'blur(10px)',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    transition: 'all 0.3s ease',
                    animation: `float 3s ease-in-out infinite ${year * 0.2}s`
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(16, 185, 129, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
                  }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                    {year === 2026 ? '🚀' : year === 2025 ? '🌟' : year === 2024 ? '🎊' : year === 2023 ? '🎭' : year === 2022 ? '🎪' : '⚡'}
                  </div>
                  <h3 style={{ 
                    fontSize: '2rem', 
                    fontWeight: 'bold', 
                    color: '#10b981',
                    margin: '0 0 1rem 0'
                  }}>
                    {year}
                  </h3>
                  <p style={{ 
                    color: '#6b7280', 
                    fontSize: '1rem',
                    margin: '0 0 1rem 0'
                  }}>
                    {galleryData[year as keyof typeof galleryData].length} אירועים
                  </p>
                  <div style={{
                    background: 'linear-gradient(135deg, #10b981, #fbbf24)',
                    color: 'white',
                    padding: '0.5rem 1.5rem',
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    display: 'inline-block'
                  }}>
                    צפו בתמונות ←
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Events for Selected Year */}
        {selectedYear && !selectedEvent && (
          <div>
            <div style={{ 
              textAlign: 'center', 
              marginBottom: '3rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem'
            }}>
              <button
                onClick={() => setSelectedYear(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: '2px solid #10b981',
                  borderRadius: '15px',
                  padding: '0.8rem 1.5rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  color: '#10b981',
                  transition: 'all 0.3s'
                }}
              >
                ← חזור לבחירת שנה
              </button>
              <h2 style={{ 
                fontSize: '2.5rem', 
                color: '#1f2937',
                fontWeight: 'bold',
                margin: '0'
              }}>
                🎭 אירועי {selectedYear}
              </h2>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '2rem'
            }}>
              {galleryData[selectedYear as keyof typeof galleryData].map((event, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedEvent(event.folder)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '20px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                    backdropFilter: 'blur(10px)',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    transition: 'all 0.3s ease',
                    animation: `float 3s ease-in-out infinite ${index * 0.3}s`
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(251, 191, 36, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
                  }}
                >
                  <div style={{ 
                    width: '80px', 
                    height: '80px', 
                    background: 'linear-gradient(135deg, #fbbf24, #10b981)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    margin: '0 auto 1.5rem auto'
                  }}>
                    🎪
                  </div>
                  <h3 style={{ 
                    fontSize: '1.3rem', 
                    fontWeight: 'bold', 
                    color: '#1f2937',
                    margin: '0 0 1rem 0',
                    lineHeight: '1.4'
                  }}>
                    {event.name}
                  </h3>
                  <div style={{
                    background: 'linear-gradient(135deg, #fbbf24, #10b981)',
                    color: 'white',
                    padding: '0.6rem 1.5rem',
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    display: 'inline-block'
                  }}>
                    פתח גלריה →
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Event Photos Gallery */}
        {selectedEvent && (
          <div>
            <div style={{ 
              textAlign: 'center',
              marginBottom: '3rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => {
                  setSelectedEvent(null);
                  setPhotos([]);
                  setSelectedIndex(null);
                }}
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: '2px solid #10b981',
                  borderRadius: '15px',
                  padding: '0.8rem 1.5rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  color: '#10b981'
                }}
              >
                ← חזור לאירועים
              </button>
              <h2 style={{ 
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', 
                color: '#1f2937',
                fontWeight: 'bold',
                margin: '0'
              }}>
                📸 {selectedEvent}
              </h2>
            </div>

            {/* On wide screens the event write-up sits to the right of the photos */}
            <style>{`
              .event-layout { display: flex; flex-direction: column; gap: 1.5rem; }
              .event-photos { min-width: 0; }
              .event-description { box-sizing: border-box; max-height: 50vh; overflow-y: auto; }
              @media (min-width: 900px) {
                .event-layout { flex-direction: row-reverse; align-items: flex-start; }
                .event-description { flex: 0 0 360px; box-sizing: border-box; position: sticky; top: 115px; max-height: calc(100vh - 130px); overflow-y: auto; }
                .event-photos { flex: 1; }
              }
            `}</style>
            <div className="event-layout" style={{ direction: 'ltr' }}>
            {(() => {
              const currentEvent = galleryData[selectedYear as keyof typeof galleryData]?.find(
                (e) => e.folder === selectedEvent
              );
              const description = currentEvent && 'description' in currentEvent ? (currentEvent as any).description as string : null;
              if (!description) return null;

              const [title, ...body] = description.split('\n');
              const paragraphs = body.join('\n').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
              return (
                <div
                  className="event-description"
                  dir="rtl"
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '20px',
                    padding: '1.25rem 1.5rem',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    textAlign: 'right'
                  }}
                >
                  <h3 style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: '#065f46',
                    margin: '0 0 0.6rem 0',
                    lineHeight: 1.35
                  }}>
                    {title}
                  </h3>
                  {paragraphs.map((paragraph, i) => (
                    <p key={i} style={{
                      whiteSpace: 'pre-line',
                      fontSize: '0.95rem',
                      lineHeight: 1.5,
                      color: '#374151',
                      margin: i === paragraphs.length - 1 ? 0 : '0 0 0.5rem 0'
                    }}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              );
            })()}

            <div className="event-photos">
            {youtubeId && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '1rem',
                marginBottom: '1.5rem',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                <div style={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: '12px', overflow: 'hidden' }}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
                    title={selectedEvent ?? 'Event video'}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                  />
                </div>
              </div>
            )}

            {loadingPhotos ? (
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '3rem',
                textAlign: 'center',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                backdropFilter: 'blur(20px)',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '2rem' }}>📸</div>
                <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>טוען תמונות...</p>
              </div>
            ) : photos.length === 0 ? (youtubeId ? null : (
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '3rem',
                textAlign: 'center',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                backdropFilter: 'blur(20px)',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                {(() => {
                  const currentEvent = galleryData[selectedYear as keyof typeof galleryData]?.find(
                    (e) => e.folder === selectedEvent
                  );
                  const videosUrl = currentEvent && 'videosUrl' in currentEvent ? (currentEvent as any).videosUrl : null;

                  if (videosUrl) {
                    return (
                      <>
                        <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎥</div>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem' }}>
                          סרטונים מהאירוע
                        </h3>
                        <p style={{ fontSize: '1.1rem', color: '#6b7280', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem auto' }}>
                          האירוע כולל סרטונים בלבד. לחצו על הכפתור למטה לצפייה בכל הסרטונים ב-Google Drive
                        </p>
                        <a
                          href={videosUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            background: 'linear-gradient(135deg, #10b981, #fbbf24)',
                            color: 'white',
                            padding: '1rem 2rem',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            textDecoration: 'none',
                            boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
                            transition: 'all 0.3s ease',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = '0 15px 35px rgba(16, 185, 129, 0.4)';
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.3)';
                          }}
                        >
                          <span style={{ fontSize: '1.5rem' }}>🎬</span>
                          <span>צפו בסרטונים</span>
                          <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </>
                    );
                  }

                  return (
                    <>
                      <div style={{ fontSize: '3rem', marginBottom: '2rem' }}>📷</div>
                      <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>
                        לא נמצאו תמונות לאירוע זה
                      </p>
                    </>
                  );
                })()}
              </div>
            )) : (
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                backdropFilter: 'blur(20px)',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                  gap: '1rem',
                  marginBottom: '2rem'
                }}>
                  {photos.map((photo, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedIndex(index)}
                      style={{
                        position: 'relative',
                        aspectRatio: '1',
                        borderRadius: '15px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.3)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                      }}
                    >
                      {photo.type === 'video' ? (
                        <>
                          <video
                            src={photo.url}
                            muted
                            playsInline
                            preload="metadata"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '3rem',
                            height: '3rem',
                            borderRadius: '50%',
                            background: 'rgba(0, 0, 0, 0.5)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.3rem',
                            color: 'white',
                            pointerEvents: 'none'
                          }}>
                            ▶️
                          </div>
                        </>
                      ) : (
                        <Image
                          src={photo.url}
                          alt={photo.name}
                          fill
                          style={{ objectFit: 'cover' }}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div style={{
                  textAlign: 'center',
                  color: '#6b7280',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}>
                  📸 {photos.length} תמונות
                </div>

                {/* Videos Button if available */}
                {(() => {
                  const currentEvent = galleryData[selectedYear as keyof typeof galleryData]?.find(
                    (e) => e.folder === selectedEvent
                  );
                  const videosUrl = currentEvent && 'videosUrl' in currentEvent ? (currentEvent as any).videosUrl : null;

                  if (videosUrl) {
                    return (
                      <div style={{ marginTop: '2rem', textAlign: 'center', paddingTop: '2rem', borderTop: '2px solid #e5e7eb' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎥</div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.75rem' }}>
                          סרטונים מהאירוע
                        </h3>
                        <p style={{ fontSize: '1rem', color: '#6b7280', marginBottom: '1.5rem' }}>
                          לצפייה בסרטונים נוספים מהאירוע
                        </p>
                        <a
                          href={videosUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            background: 'linear-gradient(135deg, #10b981, #fbbf24)',
                            color: 'white',
                            padding: '0.875rem 1.75rem',
                            borderRadius: '50px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            textDecoration: 'none',
                            boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
                            transition: 'all 0.3s ease',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = '0 15px 35px rgba(16, 185, 129, 0.4)';
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.3)';
                          }}
                        >
                          <span style={{ fontSize: '1.3rem' }}>🎬</span>
                          <span>צפו בסרטונים</span>
                          <svg style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>
            )}
            </div>
            </div>

            {/* Photo Modal */}
            {selectedPhoto && (
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000,
                  padding: '2rem'
                }}
                onClick={() => setSelectedIndex(null)}
                onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
                onTouchEnd={(e) => {
                  if (touchStartX === null) return;
                  const deltaX = e.changedTouches[0].clientX - touchStartX;
                  setTouchStartX(null);
                  if (Math.abs(deltaX) < 50) return;
                  if (deltaX < 0) showNextPhoto();
                  else showPrevPhoto();
                }}
              >
                {/* Photo counter */}
                {photos.length > 1 && (
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(0, 0, 0, 0.6)',
                    color: 'white',
                    padding: '0.4rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    direction: 'ltr',
                    zIndex: 1001
                  }}>
                    {selectedIndex! + 1} / {photos.length}
                  </div>
                )}

                {/* Previous / next buttons */}
                {photos.length > 1 && [
                  { label: '‹', side: 'left', ariaLabel: 'Previous photo', onNavigate: showPrevPhoto },
                  { label: '›', side: 'right', ariaLabel: 'Next photo', onNavigate: showNextPhoto }
                ].map(({ label, side, ariaLabel, onNavigate }) => (
                  <button
                    key={side}
                    aria-label={ariaLabel}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate();
                    }}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      [side]: '0.75rem',
                      transform: 'translateY(-50%)',
                      background: 'rgba(255, 255, 255, 0.25)',
                      border: 'none',
                      color: 'white',
                      borderRadius: '50%',
                      width: '48px',
                      height: '48px',
                      fontSize: '2rem',
                      lineHeight: 1,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 1001
                    }}
                  >
                    {label}
                  </button>
                ))}

                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    position: 'relative',
                    maxWidth: '90vw',
                    maxHeight: '90vh'
                  }}
                >
                  {selectedPhoto.type === 'video' ? (
                    <video
                      key={selectedPhoto.url}
                      src={selectedPhoto.url}
                      controls
                      autoPlay
                      playsInline
                      style={{
                        objectFit: 'contain',
                        maxWidth: '90vw',
                        maxHeight: '90vh',
                        borderRadius: '10px'
                      }}
                    />
                  ) : (
                    <Image
                      src={selectedPhoto.url}
                      alt="Full size photo"
                      width={1200}
                      height={800}
                      style={{
                        objectFit: 'contain',
                        width: 'auto',
                        height: 'auto',
                        maxWidth: '90vw',
                        maxHeight: '85vh',
                        borderRadius: '10px'
                      }}
                    />
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedIndex(null);
                    }}
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}