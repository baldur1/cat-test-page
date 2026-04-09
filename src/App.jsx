import { useState, useEffect, useCallback } from 'react'
import './App.css'

const CAT_API = 'https://api.thecatapi.com/v1/images/search'

const FACTS = [
  '고양이는 하루에 12~16시간 잠을 잡니다.',
  '고양이의 코 무늬는 모두 다릅니다. 사람의 지문처럼요.',
  '고양이는 달콤한 맛을 느끼지 못합니다.',
  '고양이는 뛸 때 시속 48km까지 달릴 수 있습니다.',
  '고양이의 귀는 180도 회전할 수 있습니다.',
  '고양이가 그루밍에 쓰는 시간은 깨어있는 시간의 30~50%입니다.',
  '고양이의 수염은 공간 폭을 측정하는 감각기관입니다.',
  '고양이는 높은 곳에서 떨어져도 항상 발로 착지합니다.',
  '고양이의 심장은 분당 140~220번 뜁니다.',
]

const randomFact = () => FACTS[Math.floor(Math.random() * FACTS.length)]
const fetchCat = () => fetch(CAT_API).then(r => r.json()).then(d => d[0].url)

function CatCard({ url, liked, onToggleLike, fact }) {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => setLoaded(false), [url])

  return (
    <div className="cat-card">
      <div className="cat-img-wrap">
        {!loaded && <span className="loader">🐾</span>}
        {url && (
          <img
            src={url}
            alt="고양이"
            onLoad={() => setLoaded(true)}
            style={{ display: loaded ? 'block' : 'none' }}
          />
        )}
      </div>
      <div className="cat-info">
        <p className="cat-fact">{fact}</p>
        <button className={`heart-btn ${liked ? 'liked' : ''}`} onClick={onToggleLike}>
          {liked ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  )
}

function GalleryItem({ onSelect }) {
  const [url, setUrl] = useState(null)
  useEffect(() => { fetchCat().then(setUrl) }, [])

  if (!url) return <div className="gallery-placeholder">🐾</div>
  return (
    <img
      src={url}
      alt="고양이"
      className="gallery-img"
      onClick={() => onSelect(url)}
      title="클릭하면 메인에 표시"
    />
  )
}

export default function App() {
  const [mainUrl, setMainUrl] = useState(null)
  const [fact, setFact] = useState(randomFact())
  const [liked, setLiked] = useState(false)
  const [galleryKey, setGalleryKey] = useState(0)

  const loadNew = useCallback(() => {
    setLiked(false)
    setFact(randomFact())
    fetchCat().then(setMainUrl)
  }, [])

  useEffect(() => { loadNew() }, [])

  const selectFromGallery = (url) => {
    setMainUrl(url)
    setLiked(false)
    setFact(randomFact())
  }

  return (
    <div className="app">
      <h1>🐱 고양이 페이지</h1>
      <p className="subtitle">세상의 모든 고양이를 여기서</p>

      <div className="controls">
        <button className="btn-new" onClick={loadNew}>새 고양이 불러오기</button>
        <button className="btn-fav" onClick={() => setLiked(l => !l)}>❤️ 찜하기</button>
        <button className="btn-random" onClick={() => setGalleryKey(k => k + 1)}>갤러리 새로고침</button>
      </div>

      <CatCard url={mainUrl} liked={liked} onToggleLike={() => setLiked(l => !l)} fact={fact} />

      <pre className="ascii-cat">{`/\\_____/\\\n(  o   o  )\n(  =^·^=  )  냐옹~\n (         )\n  (  ___  )\n   (_______)`}</pre>

      <p className="gallery-title">📸 고양이 갤러리</p>
      <div className="gallery" key={galleryKey}>
        {Array.from({ length: 9 }).map((_, i) => (
          <GalleryItem key={i} onSelect={selectFromGallery} />
        ))}
      </div>
    </div>
  )
}
