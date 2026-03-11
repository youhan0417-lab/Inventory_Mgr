export default function Home() {
  let name = 'park'
  let link = 'http://google.com'
   let 어레이 =[2,3,4]
  어레이.map(function(a,i){
    console.log(a)
  })

  어레이.map(function(a,i){
    return 10
  })
  return (
    <div>
      <h4 className="title">자재관리</h4>
      <h4 style={{color:'red'}}>자재관리</h4>
      <p className="title-sub">by dev Yu</p>
      <p className="title-sub">by dev {name}</p>
      <a href="{link}">링크</a>
    </div>
  );
}