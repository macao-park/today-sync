// 진화한 모습: 펫마다 모양과 색이 전부 다르다
const EVOPAL={R:'#e8573f',O:'#ff9f2e',F:'#ffe27a',B:'#4aa8ff',A:'#8fe3ff',V:'#7a4fc4',L:'#c9a8ff',M:'#8fa0b8',D:'#4a5570',Q:'#ff5fa2'};
const EVOSPR={
sheep:["........kk.kk.kk....",".......krrkrrkrrk...","..ddd.krPrrrrrrrrk..",".dnnnddrrrrrPrrrrrk.",".dnddnsrrrFFrrrrrrk.",".dndsswsrFFFFrrPrrk.","..ddskksrrFFrrrrrk..","...ksspskrrrrrrrrk..","....kkkkrkkrkkrkk...","..wwwwwkkwwwwkkwww..",".wwwwwwwwwwwwwwwwww.","..wwwwwwwwwwwwwwww..","....www..wwww..ww..."],
// 불꽃 드래곤 게코: 뿔, 날개, 불 꼬리
gecko:["..F..F..............","..FF.FF.....kk......","..RRRRR....kOOk.....",".RRRRRRR..kOOOk.....","RRwkRRRR.kOOOOk.....","RRkkRRRRkOOkOOk.....","RRRRRRRRRkk.kkk.....",".kkRRRRRRRRRR.......","...FFFFRRRRRRRR....F","...FFFFFRRRRRRRR..FF","....FFFRR..RRRRR.FOF","....RR.RR....RRRROOF","...RR..RR.....RRRRF.","..................."],
// 불사조 앵무새: 볏과 긴 불꽃 꼬리깃
parrot:["....F.F.F.......","....OFOFO.......",".....RRR........","....RRRRR.......","...RRwkRRR......","..FFFkkRRR......",".FF.FRRRRRR.....","....RRROORRR....","...RRROOOORRR...","...RROOFFOORRR..","....ROOFFFOORR..",".....kRkRRRRRRO.","....kk.kk..ROOFO","..........OOF.OF",".........OF..F.F",".........F..F..."],
// 등대섬 거북: 등 위에 등대와 야자수
turtle:["........FF..........","...g...kRRk.........","..ggg..kFFk.........",".gGnGg.kwwk.........","..gnG..kRRk..g......","...n...kwwk.gGg.....","...nGGGkRRkGGn......","..GGgGGGGGGGGGG.....",".GGGGgGGGgGGGGGG....","ggGGGGGGGGGGGGGGG...","gwkGdddddddddddddd..","ggkG.dddddddddddd...",".gg..ggg....ggg....."],
// 마법사 고양이: 검은 털, 보라 모자, 별 지팡이
cat:[".......V........","......VVV.......",".....VVFVV......","....VVVVVVV.....","..VVVVVVVVVVV...","..kkkkkkkkkkk...","..kkFFkkkFFkk..F","..kkFkkkkkFkk.FFF","..kkkkkQkkkkk..F.","....kkwwwkk....n.","...VVkwwwkVV..n..","..VVVkwwwkVVVk...","..VVVVVVVVVVV....","...kk.....kk....."],
// 새우 대왕: 왕관, 긴 수염, 빨간 망토
shrimp:["....F.F.F...........","....FFFFF...k.......","..k.FFRFF..k........","...kkOOOOOk.........","..OOOOOOOOOOOk......",".OOwkOOFOOFOOOR.....",".OOkkOOFOOFOORRR....",".OOOOOOFOOFOORRRR...","..wwOOOOOOOOORRRRR..","...kOkOkOkOOOORRRRR.","....k.k.k..OOOORRR..",".............OOOO...","............OO..OO.."],
// 메카 강아지: 은색 장갑, 파란 바이저, 로켓
dog:["..k........k....",".kMk......kBk...",".kMMkkkkkk.k....",".kMMMMMMMMk.....",".kBBBBBBBBk.....",".kBwBBBBBBk.....",".kMMMkkMMMk.....","..kMMMMMMkMMMkk.","..DDRRRDDMMMMMkOF","..MMMFMMMMMMMkFFO","..MMMMMMMMMMMkOF","..MD.MD..MD.MD..","..kk.kk..kk.kk..","..OF.......OF..."],
// 용왕 우파루파: 산호 아가미 뿔과 여의주
axolotl:["..Q...........Q..",".Q.Q..F.F.F..Q.Q.","..QQQ.FFFFF.QQQ..","...QQLLLLLLLQQ...",".QQQLLLLLLLLLQQQ.","...LLwkLLLwkLL...","...LLkkLLLkkLL...","...LLLLmmmLLLL...","....LLLLLLLLL....",".AA..LFFFFLLLLL..","AwAAL.FFFF.LLLLL.","AAAA.L.L..L.L.LLL",".AA............LL"],
// 번개 햄스터: 삐죽 털과 번개 꼬리
hamster:["..F..F....F..F..","..FF.FF..FF.FF......",".BFFFFFFFFFFFFB.....",".FFFFFFFFFFFFFF..FFF",".FwkFFFFFFFFwkF.FFF.",".FkkFFFFFFFFkkFFFF..","FOOwFFmmFFFwOOFFFFF.","FFwwwwwwwwwwwwFF.FF.",".FFwwwwwwwwwwFF.FF..",".FFFwwwwwwwwFFFFF...","..FF..FF..FF..F.....","..OO......OO........"],
// 달토끼: 초승달에 앉은 토끼
rabbit:["....ww..ww......","....wLw.wLw.....","....wLw.wLw.....","....wwwwwww.....","...wwkwwwkww....","...wwkwwwkww....","...wQwwQwwQw....","....wwwwwww.....","F..wwwwwwwww....","FF..ww...ww...FF","FFF..........FFF",".FFFFFFFFFFFFFF.","..FFFFFFFFFFFF..",".....FFFFFF....."],
// 수정 고슴도치: 무지개 수정 가시
hedgehog:[".......A...Q.......",".....A.AA.QQ.F.....",".....AA.AAQ.FF.g...","....L.AAAQQFFF.gg..","....LL.AQQQFF.ggg..","..L..LLAQQFFFgggg..","..LLLLLLQQFFggggAA.","..ssLLLLLQFggggAAAA",".swksLLLLnnnnggAAA.","kskksnnnnnnnnnnnn..",".sssssnnnnnnnnnn...","...ss.....ss......."]
};
