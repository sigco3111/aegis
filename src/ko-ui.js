const suits = Object.freeze({Titan:'타이탄',Vector:'벡터',Bastion:'배스천',Vesper:'베스퍼',Nacre:'네이커',Fathom:'패덤',Specter:'스펙터',Kestrel:'케스트럴',Forge:'포지',Aurora:'오로라',Ronin:'로닌',Pulsar:'펄서',Atlas:'아틀라스',Squall:'스콜',Flux:'플럭스',Stratos:'스트라토스',Onyx:'오닉스',Helios:'헬리오스',Manta:'만타',Citadel:'시타델',Comet:'코멧',Warden:'워든',Prism:'프리즘',Halcyon:'핼시온',Eclipse:'이클립스',Seraph:'세라프',Barrage:'배러지'});
const weather = Object.freeze({Auto:'자동',Clear:'맑음',Cloudy:'흐림',Rain:'비',Mist:'안개'});
const flight = Object.freeze({Loop:'수직 루프','Vertical loop':'수직 루프',Corkscrew:'코르크스크루','Wall kick':'벽 차기',Skid:'슬라이딩 착지','Back vault':'뒤로 뛰어오르기','Air dash':'공중 돌진','Barrel roll':'배럴 롤',Reversal:'급반전',Flip:'공중제비',Drift:'드리프트',Tether:'견인 중',Diving:'급강하',Glide:'활공',Boost:'부스트',Flight:'비행',Hover:'제자리 비행',Ground:'지상','Free fall':'자유 낙하','Jet rebound':'제트 반동','Solar sweep':'태양 휩쓸기','Core burst':'코어 폭발',Salvo:'일제사격','Fire jets':'화염 분사',Evade:'회피','Back roll':'뒤구르기',Riposte:'반격',Lift:'들기',Carry:'운반',Throw:'던지기','Air drop':'공중 낙하',Guard:'방어',Hit:'피격',Uppercut:'어퍼컷',Cross:'크로스',Jab:'잽',Kick:'발차기',Offline:'작동 정지'});
const touch = Object.freeze({Pause:'일시 정지',Boost:'부스트',Lower:'하강',Lift:'상승',Moves:'기동',Strike:'타격',Beam:'빔',Skills:'특수기',Guard:'방어',Pulse:'펄스',Core:'흉부 빔',Salvo:'일제사격',Flame:'화염',Sweep:'휩쓸기',Shield:'방벽',Tether:'견인',Back:'뒤로',Shock:'충격파',Rift:'파쇄',Loop:'루프',Flip:'회전',Reverse:'반전',Dash:'돌진',Dive:'급강하',Tactics:'전술',Drift:'드리프트',Flight:'비행',Tower:'타워',Pier:'부두',Grab:'들기',Focus:'조준',Dodge:'회피'});
const display = (labels,name) => Object.hasOwn(labels,name) ? labels[name] : name;
export const suitNameKo = name => display(suits,name);
export const weatherLabelKo = name => display(weather,name);
export const flightLabelKo = name => display(flight,name);
export const touchLabelKo = name => display(touch,name);
