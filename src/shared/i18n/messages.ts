/** 中文原句作为 gettext 风格键；译文顺序为 English、日本語、Français。
 * 修改原句时同步更新三种译文，保留 {0} 等插值参数。用户数据不进入此目录。 */
export const messages: Record<string, readonly [string, string, string]> = {
  "按进程分流使用应用的联网方式。域名例外仅适用于手动 HTTP 入口。": ["Process routing uses the selected app mode. Domain exceptions are available for manual HTTP endpoints.","プロセス別ルーティングは選択した接続方法を使います。ドメイン例外は手動 HTTP 接続先で利用できます。","Le routage par processus utilise le mode de l’application. Les exceptions de domaine concernent les points HTTP manuels."],
  "系统 HTTP 代理": ["System HTTP proxy","システム HTTP プロキシ","Proxy HTTP du système"],
  "Windows 按应用分流": ["Windows per-app routing","Windows アプリ別ルーティング","Routage par application Windows"],
  "在列表中选择联网方式后，Windows 会把该应用的新连接交给 AppRoute。首次启用需要管理员确认。": ["Choose a route for an app to apply it to new connections. Windows asks for administrator approval on first use.","一覧で選んだ接続方法が新しい接続に適用されます。初回は Windows の管理者承認が必要です。","Choisissez un mode dans la liste pour les nouvelles connexions. Windows demande une autorisation administrateur lors de la première activation."],
  "恢复网络会撤销 AppRoute 的进程分流。手动填过代理地址的应用还需要恢复原代理设置。": ["Network recovery removes AppRoute process routes. Restore the original proxy in any app you configured manually.","復旧すると AppRoute のプロセス別ルールを解除します。手動設定したアプリでは元のプロキシ設定に戻してください。","La restauration retire les règles de processus AppRoute. Rétablissez le proxy d’origine dans les applications configurées manuellement."],
  "进程分流未启用": ["Process routing inactive","プロセス別ルーティング無効","Routage de processus inactif"],
  "请检查 Windows 分流组件。": ["Check the Windows routing component.","Windows のルーティングコンポーネントを確認してください。","Vérifiez le composant de routage Windows."],
  "已验证进程连接": ["Process connection verified","プロセス接続を確認済み","Connexion du processus vérifiée"],
  "已观察到此应用通过所选出口收到数据。": ["This app received data through its selected route.","このアプリが選択した経路でデータを受信しました。","Cette application a reçu des données par la route sélectionnée."],
  "已应用，待新连接": ["Applied · awaiting traffic","適用済み・新規接続待ち","Appliqué · en attente de trafic"],
  "刷新应用或重新播放后，可在详情查看验证结果。": ["Refresh the app or start playback to verify a new connection in Details.","更新または再生して、新しい接続の検証結果を詳細で確認できます。","Actualisez l’application ou lancez la lecture pour vérifier une nouvelle connexion dans les détails."],
  "当前上游无法转发 UDP，该应用的远程 UDP 已暂停。": ["The current upstream cannot relay UDP. Remote UDP is paused for this app.","上流が UDP に対応していないため、このアプリの外部 UDP を停止しています。","L’amont ne relaie pas UDP. Le trafic UDP distant de cette application est suspendu."],
  "设置对新连接生效。": ["Changes apply to new connections.","新しい接続に適用されます。","Le réglage s’applique aux nouvelles connexions."],
  "启用按应用分流": ["Enable app routing","アプリ別に切り替え","Activer le routage"],
  "选择联网方式，新连接自动应用。": ["Choose a route to apply it to new connections.","接続方法を選ぶと新しい接続に適用されます。","Choisissez un mode pour les nouvelles connexions."],
  "启用 Windows 按应用分流": ["Enable Windows per-app routing","Windows のアプリ別ルーティングを有効にする","Activer le routage par application Windows"],
  "Windows 将请求一次管理员确认。启用后，直接在 AppRoute 选择每个应用的联网方式。": ["Windows will ask for administrator approval. Then choose a route for each app in AppRoute.","Windows が管理者の承認を求めます。有効にすると AppRoute で各アプリの接続方法を選べます。","Windows demandera une autorisation administrateur. Choisissez ensuite le mode de chaque application dans AppRoute."],
  "启用并应用": ["Enable and apply","有効にして適用","Activer et appliquer"],
  "为选中的应用启用按进程分流。": ["Enable process routing for the selected apps.","選択したアプリにプロセス別ルーティングを適用します。","Activer le routage par processus pour les applications sélectionnées."],
  "什么时候算已验证？": ["When is a connection verified?","いつ検証済みになりますか？","Quand une connexion est-elle vérifiée ?"],
  "已取消 Windows 授权，原联网方式已保留。": ["Windows authorization was cancelled. Your previous route is still in use.","Windows の承認はキャンセルされ、元の接続方法が維持されます。","Autorisation Windows annulée. Le mode précédent reste actif."],
  "内置分流组件启用失败，请检查 Windows 授权和组件状态。": ["Could not enable the bundled component. Check Windows authorization and component status.","内蔵コンポーネントを有効にできません。Windows の承認と状態を確認してください。","Échec de l’activation du composant intégré. Vérifiez les autorisations Windows et son état."],
  "请先启用 AppRoute 内置的 Windows 分流组件。": ["Enable the Windows routing component included in AppRoute first.","まず AppRoute 内蔵の Windows ルーティングを有効にしてください。","Activez d’abord le composant Windows inclus dans AppRoute."],
  "Windows 未能启用分流。请检查驱动许可或中继端口是否被占用。": ["Windows could not enable routing. Check driver permission and relay port availability.","Windows のルーティングを有効にできません。ドライバーの許可とポートの使用状況を確認してください。","Windows n’a pas pu activer le routage. Vérifiez l’autorisation du pilote et les ports du relais."],
  "按进程分流需要先清空此应用的域名例外。": ["Clear this app’s domain exceptions before enabling process routing.","プロセス別ルーティングを使う前に、このアプリのドメイン例外を消去してください。","Retirez les exceptions de domaine de cette application avant d’activer le routage par processus."],
  "Windows 分流服务不可用。": ["Windows routing service unavailable.","Windows ルーティングサービスが利用できません。","Le service de routage Windows est indisponible."],
  "当前平台无法启用 Windows 分流。": ["Windows routing is unavailable on this platform.","この環境では Windows ルーティングを利用できません。","Le routage Windows est indisponible sur cette plateforme."],
  "进程分流已由恢复工具撤销，请刷新列表。": ["Network recovery removed the process routes. Refresh the list.","復旧ツールがルールを解除しました。一覧を更新してください。","La restauration a retiré les règles des processus. Actualisez la liste."],
  "主程序无法安全识别，请重新扫描。": ["The executable could not be identified. Scan again.","実行ファイルを特定できません。再スキャンしてください。","L’exécutable n’a pas pu être identifié. Relancez l’analyse."],
  "应用的进程或分流端口冲突。": ["An application process or routing port conflicts with another entry.","プロセスまたはルーティングポートが競合しています。","Un processus ou un port est en conflit avec une autre entrée."],
  "同一个辅助进程已归属另一个应用。": ["This helper already belongs to another app.","この補助プロセスは別のアプリに割り当て済みです。","Ce processus auxiliaire est déjà associé à une autre application."],
  "Windows 分流组件未就绪或正被其他程序使用。": ["The Windows routing component is unavailable or busy.","Windows ルーティングコンポーネントが未準備か使用中です。","Le composant de routage Windows est indisponible ou occupé."],
  "当前 Windows 用户无权使用分流组件。": ["This Windows account does not have access to the routing component.","この Windows ユーザーには使用権限がありません。","Ce compte Windows ne peut pas accéder au composant de routage."],
  "Windows 分流服务响应无效。": ["Invalid response from the Windows routing service.","Windows ルーティングサービスの応答が無効です。","Réponse non valide du service de routage Windows."],
  "把下面的地址填进这个应用自己的 HTTP 代理设置，然后刷新或重新播放。localhost 和 127.0.0.1 应加入该应用的绕过列表。": ["Enter the address below in this app’s HTTP proxy settings, then refresh or play again. Add localhost and 127.0.0.1 to its proxy bypass list.","このアプリの HTTP プロキシ設定に下のアドレスを入力し、再読み込みまたは再生してください。localhost と 127.0.0.1 は除外リストに追加してください。","Saisissez l’adresse ci-dessous dans les paramètres de proxy HTTP de cette application, puis actualisez ou relancez la lecture. Ajoutez localhost et 127.0.0.1 aux exceptions du proxy."],
  "应用需要支持单独设置 HTTP 代理。找不到这个设置时，只在 AppRoute 里点击联网方式无法接管它的流量。": ["The app needs its own HTTP proxy setting. If it has none, selecting a mode in AppRoute alone cannot route its traffic.","アプリ側で独自の HTTP プロキシを設定する必要があります。この設定がない場合、AppRoute で接続方法を選ぶだけでは通信を振り分けられません。","L’application doit disposer de son propre réglage de proxy HTTP. Sans ce réglage, choisir un mode dans AppRoute ne suffit pas à acheminer son trafic."],
  "使用上游的入口将新连接交给此地址，节点由代理客户端决定。": ["Endpoints using the upstream send new connections to this address. The proxy client chooses the node.","上流を使う接続先は、新しい接続をこのアドレスに送ります。ノードはプロキシクライアントが選びます。","Les points d’accès en mode amont envoient les nouvelles connexions à cette adresse. Le client proxy choisit le nœud."],
  "跟随指定客户端": ["Follow selected client","指定クライアントを使用","Suivre le client sélectionné"],
  "待连接": ["Waiting for a connection","接続待ち","En attente de connexion"],
  "正在监听的入口": ["Listening endpoints","待ち受け中の接続先","Points d’accès en écoute"],
  "有转发记录的入口": ["Endpoints with forwarded traffic","転送記録のある接続先","Points d’accès ayant relayé du trafic"],
  "已选联网方式": ["Selected routing modes","選択した接続方法","Modes de connexion choisis"],
  "查看本机入口的监听状态": ["Check listening endpoints on this device","この端末の待ち受け状態を確認","Vérifier les points d’accès en écoute sur cet appareil"],
  "查看本地入口、域名例外和旧版分流记录。": ["View local endpoints, domain exceptions and routing history from earlier versions.","ローカルの接続先、ドメイン例外、旧版の振り分け履歴を確認します。","Consultez les points d’accès locaux, les exceptions de domaine et l’historique des versions précédentes."],
  "监听中 {0}": ["{0} listening","{0} 件が待ち受け中","{0} en écoute"],
  "本地入口会保留到手动停用，当前不支持定时结束。": ["Local endpoints stay active until you disable them manually. Scheduled expiry is unavailable.","ローカルの接続先は手動で停止するまで有効です。自動終了の予約はできません。","Les points d’accès restent actifs jusqu’à leur désactivation manuelle. L’arrêt programmé est indisponible."],
  "为什么显示“尚无转发记录”？": ["Why does it say “No traffic forwarded yet”?","「転送記録なし」と表示されるのはなぜですか？","Pourquoi le statut indique-t-il « Aucun trafic relayé » ?"],
  "选好联网方式后，点击“如何接入”查看地址。在应用自己的 HTTP 代理设置中填写地址，再建立新连接。": ["After choosing a mode, select “Connection instructions” to see the address. Enter it in the app’s own HTTP proxy settings and start a new connection.","接続方法を選び、「接続手順」でアドレスを確認します。アプリの HTTP プロキシ設定に入力して新しく接続してください。","Après avoir choisi un mode, ouvrez « Comment se connecter ». Saisissez l’adresse dans les paramètres de proxy HTTP de l’application et lancez une nouvelle connexion."],
  "应用找不到代理设置怎么办？": ["What if my app has no proxy setting?","アプリにプロキシ設定が見つからない場合は？","Que faire si mon application ne propose aucun réglage de proxy ?"],
  "如何选择上游？": ["How is the upstream selected?","上流の選択方法は？","Comment choisir le proxy amont ?"],
  "填写入口地址并验证转发": ["Enter the endpoint and check for traffic","アドレスを入力して転送を確認","Saisir l’adresse et vérifier le trafic"],
  "扫描识别的程序组件。此入口按地址接收连接，无法判断发送进程。": ["These components were found by the scan. The endpoint accepts connections by address and cannot identify the sending process.","スキャンで見つかったコンポーネントです。接続先はアドレスで通信を受け付けるため、送信元のプロセスは特定できません。","Ces composants ont été détectés lors de l’analyse. Le point d’accès reçoit les connexions par adresse et ne peut pas identifier leur processus d’origine."],
  "如何接入": ["Connection instructions","接続手順","Comment se connecter"],
  "已识别上游": ["Upstream detected","上流を検出","Proxy amont détecté"],
  "保存应用选择、收藏和语言。文件包含本机程序路径，请妥善保管。": ["Save app choices, favorites and language. The file contains local program paths. Store it in a safe place.","アプリの選択、お気に入り、言語を保存します。ローカルのプログラムパスを含むため、安全な場所に保管してください。","Enregistrez les choix d’applications, les favoris et la langue. Le fichier contient des chemins locaux. Conservez-le en lieu sûr."],
  "最近 20 条旧版分流记录，仅供查看。": ["The last 20 routing records from earlier versions are available to view.","旧版の振り分け履歴を直近 20 件まで閲覧できます。","Consultez les 20 dernières opérations de routage des versions précédentes."],
  "旧版分流记录仅供查看。": ["Routing records from earlier versions are read-only.","旧版の振り分け記録は閲覧専用です。","Les anciens enregistrements de routage sont en lecture seule."],
  "为建议中的应用创建专用入口。每个应用还需在自己的代理设置里接入，已选择的应用继续使用原设置。": ["Create endpoints for the suggested apps. Each app must be connected through its own proxy settings. Existing selections are preserved.","提案されたアプリに専用の接続先を作成します。各アプリ側でプロキシを設定してください。設定済みのアプリは現在の選択を維持します。","Créez un point d’accès pour chaque application suggérée, puis configurez son proxy dans l’application. Les choix existants sont conservés."],
  "本地分流服务": ["Local routing service","ローカル振り分けサービス","Service de routage local"],
  "尚无转发记录": ["No traffic forwarded yet","転送記録なし","Aucun trafic relayé"],
  "已保存联网方式，这个入口还没有成功转发记录。已填好代理地址的应用可以刷新或重新播放，再查看状态。": ["The mode is saved. This endpoint has not forwarded any traffic yet. If you already set the proxy address in the app, refresh or play again and check the status.","接続方法は保存済みですが、この接続先にはまだ転送記録がありません。アプリでプロキシのアドレスを設定済みなら、再読み込みまたは再生してから状態を確認してください。","Le mode est enregistré. Ce point d’accès n’a encore relayé aucun trafic. Si l’adresse du proxy est déjà configurée dans l’application, actualisez ou relancez la lecture et vérifiez le statut."],
  "保存": ["Save","保存","Enregistrer"],
  "刷新": ["Refresh","更新","Actualiser"],
  "恢复失败": ["Recovery failed","復元に失敗しました","Échec de la restauration"],
  "保存失败，请重试。": ["Could not save. Please try again.","保存できませんでした。もう一度お試しください。","Échec de l’enregistrement. Veuillez réessayer."],
  "上游代理客户端": ["Upstream client","上流プロキシクライアント","Client proxy amont"],
  "系统代理": ["System proxy","システムプロキシ","Proxy système"],
  "手动指定端口": ["Enter a port manually","ポートを手動指定","Saisir un port"],
  "请选择要跟随的客户端": ["Choose a client to follow","使用するクライアントを選択","Choisissez le client à suivre"],
  "等待 {0} 启动": ["Waiting for {0}","{0} の起動を待機中","En attente de {0}"],
  "等待代理客户端": ["Waiting for a proxy client","プロキシクライアントを待機中","En attente d’un client proxy"],
  "选择代理客户端": ["Choose a proxy client","プロキシクライアントを選択","Choisir un client proxy"],
  "请在入口设置中选择要跟随的客户端。": ["Choose a client in Endpoint settings.","接続先の設定で使用するクライアントを選んでください。","Choisissez le client à suivre dans les paramètres des points d’accès."],
  "客户端就绪后，新连接会自动使用它。": ["New connections will use the client when it is ready.","クライアントの準備ができると、新しい接続で自動的に使用されます。","Les nouvelles connexions utiliseront le client dès qu’il sera prêt."],
  "启动代理客户端后会自动识别。多个客户端同时可用时优先跟随系统代理，也可以按名称选择。": ["Start your proxy client to connect automatically. When several clients are available, AppRoute follows the system proxy. You can also choose a client by name.","起動したプロキシクライアントを自動検出します。複数ある場合はシステムプロキシを優先します。名前でも選択できます。","Lancez votre client proxy pour le détecter automatiquement. Si plusieurs sont disponibles, AppRoute suit le proxy système. Vous pouvez aussi choisir un client par son nom."],
  "代理例外使用当前上游。停用入口会移除此应用的例外。": ["Proxy exceptions use the current upstream. Disabling the endpoint removes its exceptions.","プロキシ例外には現在の上流を使用します。接続先を停止すると例外は削除されます。","Les exceptions utilisent le proxy amont actuel. Désactiver le point d’accès supprime ses exceptions."],
  "使用当前上游处理新连接。上游不可用时等待客户端恢复。": ["New connections use the current upstream. If it is unavailable, reconnect once the client is ready.","新しい接続は現在の上流を利用します。上流が使えないときはクライアントの復帰後に再接続してください。","Les nouvelles connexions utilisent le proxy amont actif. S’il est indisponible, reconnectez-vous une fois le client prêt."],
  "选择上游方式": ["Upstream selection","上流の選択方法","Sélection du proxy amont"],
  "上游选择无效。": ["Invalid upstream selection.","上流の選択が無効です。","Sélection du proxy amont invalide."],
  "未接入": ["Not connected","未接続","Non raccordée"],
  "使用上游": ["Use upstream","上流を使用","Utiliser le proxy amont"],
  "应用专用入口": ["Application endpoint","アプリ専用の接続先","Point d’accès de l’application"],
  "入口已就绪，等待应用接入。": ["The endpoint is ready. Connect the app to it.","接続先の準備ができました。アプリから接続してください。","Le point d’accès est prêt. Connectez-y l’application."],
  "端口被占用或不可用": ["Port busy or unavailable","ポートが使用中または利用不可","Port occupé ou indisponible"],
  "此入口最近转发成功：{0}": ["Last successful forwarding: {0}","最終転送成功：{0}","Dernier transfert réussi à {0}"],
  "记录只证明该端口转发过流量，无法据此识别进程或远端节点。": ["Traffic passed through this port. The process and remote node cannot be identified here.","このポートで転送を確認しました。プロセスとリモートノードは識別できません。","Du trafic a transité par ce port. Le processus et le nœud distant ne peuvent pas être identifiés ici."],
  "本地入口设置已保存。": ["Local endpoint saved.","ローカル接続先を保存しました。","Point d’accès local enregistré."],
  "停用全部本地入口？": ["Disable all local endpoints?","すべてのローカル接続先を停止しますか？","Désactiver tous les points d’accès locaux ?"],
  "请先在已接入的应用中恢复原代理设置，然后关闭本地入口。": ["Restore the original proxy settings in each connected app before closing its local endpoint.","先に接続中の各アプリで元のプロキシ設定に戻し、その後ローカル接続先を停止してください。","Rétablissez le proxy d’origine de chaque application raccordée avant de fermer son point d’accès."],
  "停用入口": ["Disable endpoint","接続先を停止","Désactiver le point d’accès"],
  "本地入口已停用": ["Local endpoints disabled","ローカル接続先を停止しました","Points d’accès locaux désactivés"],
  "本地分流入口": ["Local routing","ローカル振り分け","Routage local"],
  "固定上游": ["Fixed upstream","固定の上流プロキシ","Proxy amont fixe"],
  "尚未设置": ["Not set","未設定","Non configuré"],
  "入口设置": ["Endpoint settings","接続先の設定","Paramètres des points d’accès"],
  "HTTP 代理端口": ["HTTP proxy port","HTTP プロキシポート","Port du proxy HTTP"],
  "接入方式": ["Connect an app","接続手順","Raccorder une application"],
  "选择联网方式后，点击应用名称查看专用地址。退出 AppRoute 将关闭这些入口。": ["Choose a route, then click the app name for its address. Quitting AppRoute closes its endpoints.","接続方式を選び、アプリ名をクリックして専用アドレスを確認します。AppRoute の終了時に接続先は閉じます。","Choisissez un mode, puis cliquez sur le nom pour afficher l’adresse dédiée. Quitter AppRoute ferme ces points d’accès."],
  "保留了旧版的 {0} 条应用记录，本版不会自动导入。": ["{0} legacy app records were retained. They are not imported automatically.","旧版のアプリ記録 {0} 件を保持しています。自動インポートは行いません。","{0} anciennes entrées sont conservées. Leur importation est manuelle."],
  "停用全部本地入口": ["Disable all local endpoints","ローカル接続先をすべて停止","Désactiver tous les points d’accès locaux"],
  "查看入口": ["View endpoint","接続先を表示","Voir le point d’accès"],
  "尚未创建应用入口。": ["No application endpoints yet.","アプリ専用の接続先はまだありません。","Aucun point d’accès créé pour le moment."],
  "AppRoute 直接建立连接。系统中已有的 VPN 和网络路由仍然适用。": ["AppRoute opens the connection directly. Existing system routes and VPNs still apply.","AppRoute が直接接続します。システムの経路と VPN は引き続き適用されます。","AppRoute ouvre la connexion directement. Le routage système et les VPN existants restent applicables."],
  "仅转发到指定代理端口。上游不可用时返回错误。": ["Forwards to the specified proxy port. An unavailable upstream returns an error.","指定したプロキシポートへ転送します。上流が利用できない場合はエラーになります。","Transmet au port du proxy choisi. Une erreur est renvoyée si le proxy est indisponible."],
  "在这个应用自己的 HTTP 代理设置中填写下方地址，再建立新连接。请把 localhost 和 127.0.0.1 加入该应用的绕过列表。": ["Enter this address in the app’s HTTP proxy settings and start a new connection. Add localhost and 127.0.0.1 to its bypass list.","アプリの HTTP プロキシに下のアドレスを設定して再接続します。localhost と 127.0.0.1 は除外リストに追加してください。","Saisissez cette adresse dans les paramètres proxy HTTP de l’application puis reconnectez-la. Ajoutez localhost et 127.0.0.1 aux exclusions."],
  "支持应用主动发送的 HTTP 和 HTTPS 代理流量。没有独立代理设置的应用继续使用原网络。": ["Accepts HTTP and HTTPS traffic sent by the app. Apps without their own proxy settings keep their current connection.","アプリが送信した HTTP・HTTPS プロキシ通信を受け付けます。個別設定のないアプリは元の接続を使います。","Accepte le trafic HTTP et HTTPS envoyé par l’application. Les applications sans réglage proxy propre gardent leur connexion habituelle."],
  "填写 VPN 客户端已经开放的 HTTP 或混合代理端口。节点、订阅和规则由该客户端决定。": ["Enter the existing HTTP or mixed port of your VPN client. That client controls its nodes, subscriptions and rules.","VPN クライアントが既に公開している HTTP または混合ポートを入力します。ノード、サブスクリプション、ルールはそのクライアントが管理します。","Indiquez le port HTTP ou mixte déjà ouvert par votre client VPN. Celui-ci gère ses nœuds, abonnements et règles."],
  "本地分流服务不可用。": ["Local routing is unavailable.","ローカル振り分けを利用できません。","Le routage local est indisponible."],
  "应用继续使用原有网络设置。": ["The app keeps its existing network settings.","アプリの既存のネットワーク設定を使用します。","L’application conserve ses réglages réseau."],
  "入口不可用": ["Endpoint unavailable","接続先を利用不可","Point d’accès indisponible"],
  "入口已转发": ["Traffic forwarded","転送を確認","Trafic transmis"],
  "等待接入": ["Awaiting traffic","接続待ち","En attente de trafic"],
  "受保护程序": ["Protected application","保護対象アプリ","Application protégée"],
  "先选择联网方式，再在应用中填写专用入口。": ["Choose a route, then enter its dedicated endpoint in the app.","接続方式を選んでからアプリに専用接続先を入力します。","Choisissez un mode puis saisissez l’adresse dédiée dans l’application."],
  "外观与本地设置备份": ["Appearance and local settings backups","外観とローカル設定のバックアップ","Apparence et sauvegardes locales"],
  "退出 AppRoute（关闭本地入口）": ["Quit AppRoute and close endpoints","接続先を閉じて AppRoute を終了","Quitter AppRoute et fermer les points d’accès"],
  "退出（关闭本地入口）": ["Quit and close endpoints","接続先を閉じて終了","Quitter et fermer les points d’accès"],
  "已设置显示已创建本地入口的应用。": ["Configured lists apps with a local endpoint.","「設定済み」には接続先を作成したアプリが表示されます。","La vue configurée affiche les applications disposant d’un point d’accès."],
  "代理例外使用固定上游。停用入口会移除此应用的例外。": ["Proxy exceptions use the fixed upstream. Disabling an endpoint removes its exceptions.","プロキシ例外には固定の上流を使用します。接続先の停止時に例外は削除されます。","Les exceptions proxy utilisent le proxy amont fixe. Désactiver le point d’accès supprime ses exceptions."],
  "离线恢复工具": ["Offline recovery tool","オフライン復旧ツール","Outil de récupération hors ligne"],
  "本地分流设置已变化，请刷新后重试。": ["Local routing has changed. Refresh and retry.","設定が変わりました。更新して再試行してください。","Les réglages ont changé. Actualisez et réessayez."],
  "本地分流记录无法校验，已停止入口。请检查备份。": ["Local routing data is invalid. Endpoints have stopped. Check your backup.","ローカル記録を検証できません。接続先を停止しました。バックアップを確認してください。","Les données locales sont invalides. Les points d’accès sont arrêtés. Vérifiez la sauvegarde."],
  "上游由原客户端管理。AppRoute 只修改自己的本地入口。": ["The upstream belongs to its client. AppRoute only manages its own endpoints.","上流は元のクライアントが管理します。AppRoute は自身の接続先のみを管理します。","L’amont est géré par son client. AppRoute gère uniquement ses points d’accès."],
  "请选择有效的本机 HTTP 代理端口，不能指向 AppRoute 自己。": ["Choose a valid local HTTP proxy port outside AppRoute.","AppRoute 以外の有効なローカル HTTP プロキシポートを指定してください。","Choisissez un port proxy HTTP local valide distinct des ports AppRoute."],
  "请先填写上游客户端已经开放的本机 HTTP 代理端口。": ["First enter the local HTTP proxy port already opened by the upstream client.","先に上流クライアントの既存の HTTP プロキシポートを入力してください。","Indiquez d’abord le port HTTP local déjà ouvert par le client amont."],
  "此程序受保护或缺少有效路径，不能接入。": ["This app is protected or lacks a valid path.","保護対象またはパスが無効なため接続できません。","Cette application est protégée ou son chemin est invalide."],
  "离线恢复工具未就绪，请重试。": ["Offline recovery is not ready. Please try again.","オフライン復旧の準備ができていません。再試行してください。","L’outil de récupération hors ligne est indisponible. Réessayez."],
  "应用身份或联网方式无效。": ["Invalid application identity or routing mode.","アプリの識別情報か接続方式が無効です。","Identité ou mode de connexion invalide."],
  "应用路径已变化，请重新核对。": ["The application path changed. Check it again.","アプリのパスが変わりました。再確認してください。","Le chemin de l’application a changé. Vérifiez-le."],
  "本地端口冲突，请重新选择。": ["Local port conflict. Choose another port.","ポートが競合しています。別のポートを選択してください。","Conflit de ports. Choisissez un autre port."],
  "AppRoute 本地入口已停用。已接入的应用请恢复原代理设置。": ["Local endpoints were stopped. Restore each connected app’s original proxy setting.","ローカル接続先を停止しました。各アプリの元のプロキシ設定に戻してください。","Les points d’accès ont été arrêtés. Rétablissez le proxy initial de chaque application."],
  "已核对本机监听端口。": ["Local listening ports checked.","ローカル待受ポートを確認しました。","Ports locaux en écoute vérifiés."],
  "辅助进程": ["Helper processes","補助プロセス","Processus auxiliaires"],
  "辅助进程核对未完成，将自动重试。": ["Could not finish checking helper processes. AppRoute will retry.","補助プロセスの確認が完了していません。自動的に再試行します。","La vérification des processus auxiliaires est incomplète. AppRoute réessaiera."],
  "上游连接测试": ["Upstream connection test","上流接続テスト","Test de connexion au proxy amont"],
  "未找到可用的上游。请检查入口设置。": ["No upstream found. Check the endpoint settings.","利用できる上流がありません。入口設定を確認してください。","Aucun proxy amont trouvé. Vérifiez les réglages du point d’entrée."],
  "发现多个上游，请选择要使用的客户端。": ["Multiple upstreams found. Choose a client.","複数の上流が見つかりました。使用するクライアントを選択してください。","Plusieurs proxys amont détectés. Choisissez un client."],
  "已通过上游验证 github.com:443 的 TLS 连接。": ["Verified a TLS connection to github.com:443 through the upstream.","上流経由で github.com:443 の TLS 接続を検証しました。","Connexion TLS à github.com:443 vérifiée via le proxy amont."],
  "通过上游验证 github.com:443 的 TLS 连接失败。": ["Could not verify a TLS connection to github.com:443 through the upstream.","上流経由で github.com:443 の TLS 接続を検証できませんでした。","Impossible de vérifier la connexion TLS à github.com:443 via le proxy amont."],
  "本地记录或监听端口需要检查。": ["Check local records and listening ports.","ローカル記録と待受ポートを確認してください。","Vérifiez les données locales et les ports en écoute."],
  "查看": ["View","表示","Voir"],
  "正在安装": ["Installing","インストール中","Installation en cours"],
  "可安装更新": ["Ready to install","インストール可能","Prêt à installer"],
  "更新下载中": ["Downloading update","更新をダウンロード中","Téléchargement"],
  "下载未完成": ["Download incomplete","ダウンロード未完了","Téléchargement incomplet"],
  "正在保存升级前备份": ["Saving upgrade backup","更新前バックアップを保存中","Sauvegarde avant mise à jour"],
  "正在校验安装包": ["Verifying installer","インストーラーを検証中","Vérification du programme"],
  "安装包已就绪": ["Installer ready","インストーラーの準備完了","Programme prêt"],
  "正在下载更新": ["Downloading update","更新をダウンロード中","Téléchargement en cours"],
  "取消下载": ["Cancel download","ダウンロードを中止","Annuler le téléchargement"],
  "安装并重启": ["Install and restart","インストールして再起動","Installer et redémarrer"],
  "打开安装包": ["Open installer","インストーラーを開く","Ouvrir le programme"],
  "打开下载目录": ["Open download folder","ダウンロード先を開く","Ouvrir le dossier"],
  "重新下载": ["Download again","再ダウンロード","Télécharger à nouveau"],
  "安装前将再次备份设置，随后退出并自动安装、重新打开。": ["Settings will be backed up again, then AppRoute will close, install the update and reopen.","設定を再度バックアップしてから AppRoute を終了し、自動インストール後に再起動します。","Les paramètres seront à nouveau sauvegardés, puis AppRoute se fermera, installera la mise à jour et redémarrera."],
  "打开安装包后，将 AppRoute 拖入应用程序文件夹完成替换。": ["Open the installer and drag AppRoute into Applications to replace the app.","インストーラーを開き、AppRoute をアプリケーションフォルダへドラッグして置き換えてください。","Ouvrez le programme et faites glisser AppRoute dans Applications pour le remplacer."],
  "当前为目录运行版，请从下载目录手动运行安装包。": ["This app is running from a folder. Run the installer manually from the download folder.","フォルダから実行中のため、ダウンロード先からインストーラーを手動で実行してください。","Cette version s’exécute depuis un dossier. Lancez manuellement le programme téléchargé."],
  "下载已取消，可随时重新下载。": ["Download cancelled. You can try again at any time.","ダウンロードを中止しました。いつでも再試行できます。","Téléchargement annulé. Vous pouvez réessayer à tout moment."],
  "安装包已打开；请手动完成替换后重新打开 AppRoute。": ["Installer opened. Complete the replacement manually and reopen AppRoute.","インストーラーを開きました。手動で置き換えた後、AppRoute を再起動してください。","Programme ouvert. Terminez le remplacement manuellement puis rouvrez AppRoute."],
  "下载目录已打开；请手动完成安装后重新打开 AppRoute。": ["Download folder opened. Complete installation manually and reopen AppRoute.","ダウンロード先を開きました。手動でインストールを完了し、AppRoute を再起動してください。","Dossier ouvert. Terminez l’installation manuellement puis rouvrez AppRoute."],
  "下载取消失败，请稍后重试。": ["Could not cancel the download. Try again shortly.","ダウンロードを中止できませんでした。しばらくして再試行してください。","Impossible d’annuler. Réessayez dans un instant."],
  "正在准备安装更新，请稍后操作。": ["Preparing the update. Please wait.","更新を準備しています。しばらくお待ちください。","Préparation de la mise à jour. Veuillez patienter."],
  "桌面后台正在结束，请稍后重试。": ["The background service is stopping. Try again shortly.","バックグラウンドサービスを終了中です。しばらくして再試行してください。","Le service d’arrière-plan s’arrête. Réessayez dans un instant."],
  "后台操作尚未结束，请稍后更新。": ["A background operation is still running. Update later.","バックグラウンド処理が実行中です。後で更新してください。","Une opération est encore en cours. Réessayez plus tard."],
  "有分流或设置操作尚未完成，请稍后更新。": ["A routing or settings operation is pending. Update after it finishes.","ルーティングまたは設定の処理が未完了です。完了後に更新してください。","Une opération de routage ou de réglage est en cours. Attendez sa fin."],
  "安装包信息无效，请重新检查更新。": ["Invalid installer information. Check for updates again.","インストーラー情報が無効です。更新を再確認してください。","Informations du programme invalides. Recherchez à nouveau les mises à jour."],
  "另一个更新任务仍在进行，请稍后重试。": ["Another update task is running. Try again shortly.","別の更新処理が実行中です。しばらくして再試行してください。","Une autre mise à jour est en cours. Réessayez plus tard."],
  "下载地址无效，请重新检查更新。": ["Invalid download address. Check for updates again.","ダウンロード先が無効です。更新を再確認してください。","Adresse de téléchargement invalide. Recherchez à nouveau les mises à jour."],
  "下载重定向过多，请稍后重试。": ["Too many download redirects. Try again later.","ダウンロードの転送回数が多すぎます。後で再試行してください。","Trop de redirections. Réessayez plus tard."],
  "更新目录不可用，请检查磁盘权限。": ["The update folder is unavailable. Check disk permissions.","更新フォルダを利用できません。ディスクのアクセス権を確認してください。","Dossier de mise à jour indisponible. Vérifiez les autorisations du disque."],
  "下载安装包失败，请检查网络后重试。": ["Download failed. Check your connection and try again.","ダウンロードに失敗しました。接続を確認して再試行してください。","Échec du téléchargement. Vérifiez la connexion et réessayez."],
  "安装包校验失败，请重新下载。": ["Installer verification failed. Download it again.","インストーラーの検証に失敗しました。再ダウンロードしてください。","La vérification a échoué. Téléchargez à nouveau le programme."],
  "下载安装包失败，请检查网络或磁盘空间后重试。": ["Download failed. Check your connection and free disk space, then retry.","ダウンロードに失敗しました。接続とディスク空き容量を確認して再試行してください。","Échec du téléchargement. Vérifiez la connexion et l’espace disque, puis réessayez."],
  "请先完成安装包下载。": ["Complete the download first.","先にダウンロードを完了してください。","Terminez d’abord le téléchargement."],
  "安装包路径无效，请重新下载。": ["Invalid installer path. Download it again.","インストーラーのパスが無効です。再ダウンロードしてください。","Chemin du programme invalide. Téléchargez-le à nouveau."],
  "发布内容已变化，请重新检查并下载。": ["The release has changed. Check again and download the new file.","リリース内容が変更されました。再確認してダウンロードしてください。","La version publiée a changé. Vérifiez et téléchargez à nouveau."],
  "安装器未能启动，请重试或打开下载目录。": ["The installer could not start. Retry or open the download folder.","インストーラーを起動できませんでした。再試行するかダウンロード先を開いてください。","Impossible de lancer l’installation. Réessayez ou ouvrez le dossier."],
  "安装包未能打开，请在下载目录中手动安装。": ["The installer could not open. Install manually from the download folder.","インストーラーを開けませんでした。ダウンロード先から手動でインストールしてください。","Impossible d’ouvrir le programme. Installez-le manuellement depuis le dossier."],
  "GitHub 仓库": ["GitHub repository", "GitHub リポジトリ", "Dépôt GitHub"],
  "更多应用选项": ["More app options", "アプリのその他の操作", "Autres options"],
  "更新日志": ["Release notes", "更新履歴", "Notes de version"],
  "在线文档": ["Online documentation", "オンライン文書", "Documentation en ligne"],
  "查看可用更新": ["View available update", "利用可能な更新を表示", "Voir la mise à jour disponible"],
  "有新版本": ["Update available", "新しいバージョン", "Mise à jour disponible"],
  "更新": ["Update", "更新", "Mettre à jour"],
  "自动检查新版本": ["Check for updates automatically", "新しいバージョンを自動確認", "Rechercher automatiquement les mises à jour"],
  "更新偏好未能保存，下次将使用默认设置。": ["Update preferences could not be saved. Defaults will be used next time.", "更新設定を保存できませんでした。次回は初期設定を使用します。", "Impossible d’enregistrer les préférences de mise à jour. Les valeurs par défaut seront utilisées au prochain démarrage."],
  "其他 Mihomo 客户端": ["Other Mihomo clients", "他の Mihomo クライアント", "Autres clients Mihomo"],
  "只读检查控制接口能力，当前分流仍由 Clash Party 管理。": ["Inspect control API capabilities without changes. Clash Party still manages routing.", "制御 API の機能を読み取り専用で確認します。現在のルーティングは Clash Party が管理します。", "Vérifiez les capacités de l’API sans modification. Clash Party gère toujours le routage."],
  "检查兼容性": ["Check compatibility", "互換性を確認", "Vérifier la compatibilité"],
  "选择运行配置并检查": ["Select runtime config and inspect", "実行設定を選んで確認", "Choisir la configuration et vérifier"],
  "选择客户端正在使用的运行配置。只读取本机控制接口，文件内容和密钥不会发送到界面或保存。": ["Select the runtime configuration currently used by the client. Only the local control API is read; file contents and credentials are never sent to the UI or saved.", "クライアントが使用中の実行設定を選択してください。ローカル制御 API のみを読み取り、ファイル内容やキーを画面に送信・保存しません。", "Choisissez la configuration utilisée par le client. Seule l’API locale est consultée ; le contenu et les identifiants ne sont ni transmis à l’interface ni enregistrés."],
  "接口可访问不等于支持分流；配置保存与恢复仍需按客户端验证。": ["An accessible API does not prove routing support. Configuration persistence and recovery need client-specific verification.", "API にアクセスできてもルーティング対応の証明にはなりません。保存と復元はクライアントごとの検証が必要です。", "Une API accessible ne prouve pas la prise en charge du routage. La persistance et la restauration doivent être vérifiées pour chaque client."],
  "进程识别设置": ["Process identification setting", "プロセス識別設定", "Réglage d’identification des processus"],
  "重启后规则保留": ["Rules retained after restart", "再起動後の規則保持", "Conservation des règles après redémarrage"],
  "连接记录读取": ["Connection records access", "接続記録の読み取り", "Accès aux connexions"],
  "UDP 接管": ["UDP capture", "UDP の取り込み", "Prise en charge UDP"],
  "已确认": ["Confirmed", "確認済み", "Confirmé"],
  "未启用": ["Not enabled", "無効", "Non activé"],
  "未验证": ["Unverified", "未検証", "Non vérifié"],
  "检查时间": ["Checked at", "確認時刻", "Vérifié à"],
  "无法读取本机 Mihomo 控制接口，请检查控制端口和密钥。": ["Cannot read the local Mihomo API. Check the control port and credentials.", "ローカル Mihomo API を読み取れません。制御ポートとキーを確認してください。", "Impossible de lire l’API Mihomo locale. Vérifiez le port de contrôle et les identifiants."],
  "控制端口或密钥格式无效。": ["Invalid control port or credential format.", "制御ポートまたはキーの形式が無効です。", "Format du port de contrôle ou des identifiants invalide."],
  "此端口未确认为 Mihomo 控制接口。": ["This port was not confirmed as a Mihomo control API.", "このポートは Mihomo 制御 API と確認できません。", "Ce port n’a pas été identifié comme une API Mihomo."],
  "已识别内核；其他客户端的配置所有权尚未验证，仅供查看。": ["Core identified. Configuration ownership for other clients is unverified; read-only inspection only.", "コアを確認しました。他のクライアントの設定所有権は未検証のため、参照のみです。", "Moteur identifié. La propriété des configurations des autres clients n’est pas vérifiée ; consultation uniquement."],
  "当前内核不是规则模式。": ["The core is not in rule mode.", "コアはルールモードではありません。", "Le moteur n’est pas en mode règles."],
  "暂时无法确认进程识别设置。": ["Process identification settings could not be confirmed.", "プロセス識別設定を確認できません。", "Les réglages d’identification des processus n’ont pas pu être confirmés."],
  "暂时无法读取连接记录。": ["Connection records could not be read.", "接続記録を読み取れません。", "Les connexions n’ont pas pu être consultées."],
  "无法读取本机控制配置，请选择包含有效回环控制端口的运行配置。": ["Cannot read local control settings. Select a runtime config with a valid loopback control port.", "ローカル制御設定を読み取れません。有効なループバック制御ポートを含む実行設定を選んでください。", "Impossible de lire les réglages locaux. Choisissez une configuration avec un port de contrôle local valide."],
  "域名例外": ["Domain exceptions", "ドメイン例外", "Exceptions de domaine"],
  "编辑例外": ["Edit exceptions", "例外を編集", "Modifier les exceptions"],
  "添加例外": ["Add exception", "例外を追加", "Ajouter une exception"],
  "删除例外": ["Remove exception", "例外を削除", "Supprimer l’exception"],
  "应用例外": ["Apply exceptions", "例外を適用", "Appliquer les exceptions"],
  "没有域名例外": ["No domain exceptions", "ドメイン例外はありません", "Aucune exception de domaine"],
  "匹配方式": ["Match type", "一致方法", "Type de correspondance"],
  "精确域名": ["Exact domain", "完全一致", "Domaine exact"],
  "域名及其子域名": ["Domain and subdomains", "ドメインとサブドメイン", "Domaine et sous-domaines"],
  "域名": ["Domain", "ドメイン", "Domaine"],
  "先为应用选择直连或代理，再设置域名例外。": ["Choose direct or proxy routing for the app before adding exceptions.", "先にアプリの直接接続またはプロキシを選択してください。", "Choisissez un routage direct ou proxy avant d’ajouter des exceptions."],
  "所有目标沿用这个应用的联网方式。": ["All destinations use this app’s routing mode.", "すべての宛先でこのアプリの接続方法を使います。", "Toutes les destinations suivent le routage de cette application."],
  "仅影响此应用。精确域名优先，其次是更长的域名后缀；其他目标沿用应用设置。": ["Only affects this app. Exact domains take priority, then longer suffixes. Other destinations use the app setting.", "このアプリのみに適用。完全一致、長いドメイン接尾辞の順に優先し、他の宛先はアプリ設定に従います。", "Cette application uniquement. Priorité aux domaines exacts, puis aux suffixes les plus longs. Les autres destinations suivent le réglage de l’application."],
  "代理例外跟随已绑定组；组消失时拒绝对应连接。切回按规则会移除本应用的全部例外。": ["Proxy exceptions follow the bound group and reject matching connections if it disappears. Switching to original rules removes all exceptions for this app.", "プロキシ例外は関連付けたグループに従い、消失時は該当接続を拒否します。元の規則に戻すと例外をすべて削除します。", "Les exceptions proxy suivent le groupe associé et refusent les connexions si celui-ci disparaît. Revenir aux règles d’origine supprime toutes les exceptions de cette application."],
  "每个应用最多设置 20 条域名例外。": ["Each app supports up to 20 domain exceptions.", "各アプリの例外は最大 20 件です。", "Chaque application accepte jusqu’à 20 exceptions de domaine."],
  "请输入有效域名，不含协议、端口或通配符。": ["Enter a valid domain without a scheme, port or wildcard.", "プロトコル・ポート・ワイルドカードを含まない有効なドメインを入力してください。", "Saisissez un domaine valide sans protocole, port ni caractère générique."],
  "同一种匹配方式不能重复设置相同域名。": ["Duplicate domains with the same match type are not allowed.", "同じ一致方法で同一ドメインを重複登録できません。", "Un domaine ne peut pas être dupliqué avec le même type de correspondance."],
  "域名例外需要已管理的精确程序路径。": ["Domain exceptions require a managed, exact program path.", "ドメイン例外には管理済みの正確なプログラムパスが必要です。", "Les exceptions exigent un chemin de programme exact déjà géré."],
  "程序路径无法安全用于组合规则。": ["The program path cannot be safely used in a combined rule.", "このパスは組み合わせ規則に安全に使用できません。", "Le chemin ne peut pas être utilisé en toute sécurité dans une règle combinée."],
  "请先选择有效的代理组。": ["Select a valid proxy group first.", "先に有効なプロキシグループを選択してください。", "Sélectionnez d’abord un groupe proxy valide."],
  "请先结束临时分流，再设置域名例外。": ["End temporary routing before editing domain exceptions.", "ドメイン例外を設定する前に一時設定を終了してください。", "Terminez le routage temporaire avant de modifier les exceptions."],
  "请先移除域名例外，再设置临时分流。": ["Remove domain exceptions before using temporary routing.", "一時設定を使う前にドメイン例外を削除してください。", "Supprimez les exceptions avant d’utiliser le routage temporaire."],
  "沿用原有规则时不能包含应用域名例外。": ["Original-rule mode cannot include app domain exceptions.", "元の規則モードにはアプリのドメイン例外を含められません。", "Le mode des règles d’origine ne peut pas contenir d’exceptions par application."],
  "域名例外顺序无效。": ["Invalid domain exception order.", "ドメイン例外の順序が無効です。", "Ordre des exceptions invalide."],
  "这次涉及域名例外，请通过应用详情或备份预览恢复。": ["This change includes domain exceptions. Restore them in app details or a backup preview.", "ドメイン例外を含む変更です。アプリ詳細またはバックアッププレビューで復元してください。", "Cette modification comprend des exceptions. Restaurez-les dans les détails de l’application ou l’aperçu d’une sauvegarde."],
  "无": ["None", "なし", "Aucun"],

  '程序路径检查': ['Program path check', 'プログラムパスの確認', 'Vérification des chemins'],
  '程序路径': ['Program path', 'プログラムパス', 'Chemin du programme'],
  '检查程序路径': ['Check program paths', 'プログラムパスを確認', 'Vérifier les chemins'],
  '升级或搬家后，核对已管理应用的失效路径，再确认重绑。': ['After an upgrade or move, review unavailable paths and confirm new bindings.', '更新や移動後、管理中アプリの無効なパスを確認し、再関連付けを承認します。', 'Après une mise à jour ou un déplacement, vérifiez les chemins indisponibles puis confirmez leur réassociation.'],
  '未发现失效的已管理程序路径。': ['No unavailable managed program paths were found.', '管理中のプログラムに無効なパスは見つかりませんでした。', 'Aucun chemin de programme géré indisponible n’a été trouvé.'],
  '请先结束临时分流，再重绑程序路径。': ['End temporary routing before rebinding the program path.', 'パスを再関連付けする前に一時設定を終了してください。', 'Terminez le routage temporaire avant de réassocier le chemin.'],
  '原程序路径仍可用，不能作为失效路径替换。': ['The original path is still available and cannot be replaced as an unavailable path.', '元のパスはまだ利用可能なため、無効なパスとして置き換えられません。', 'Le chemin d’origine est encore disponible ; il ne peut pas être remplacé comme chemin invalide.'],
  '目标应用已有分流，请先核对，不能覆盖另一应用。': ['The target app already has routing. Review it first; another app cannot be overwritten.', '対象アプリには既に設定があります。別アプリを上書きせず、先に確認してください。', 'L’application cible possède déjà un routage. Vérifiez-le ; une autre application ne peut pas être écrasée.'],
  '应用后替换失效路径': ['Replace unavailable path on apply', '適用後に無効なパスを置換', 'Remplacer le chemin indisponible à l’application'],
  '重绑会替换所选应用的旧路径规则；辅助进程重新识别。': ['Rebinding replaces the selected app’s old path rules; helper processes are identified again.', '選択したアプリの旧パス規則を置き換え、補助プロセスを再識別します。', 'La réassociation remplace les anciennes règles de chemin de l’application sélectionnée et réidentifie les processus auxiliaires.'],
  '场景方案': ['Routing scenarios', 'シナリオ', 'Scénarios de routage'],
  '新建方案': ['New scenario', 'シナリオを作成', 'Nouveau scénario'],
  '保存方案': ['Save scenario', 'シナリオを保存', 'Enregistrer le scénario'],
  '方案名称': ['Scenario name', 'シナリオ名', 'Nom du scénario'],
  '保存时间': ['Saved at', '保存日時', 'Enregistré le'],
  '预览应用': ['Preview changes', '適用をプレビュー', 'Aperçu des modifications'],
  '删除方案？': ['Delete scenario?', 'シナリオを削除しますか？', 'Supprimer le scénario ?'],
  '只删除所选方案，当前分流保持不变。': ['Only this scenario is deleted. Current routing is unchanged.', 'このシナリオのみを削除します。現在の振り分けは変わりません。', 'Seul ce scénario est supprimé. Le routage actuel reste inchangé.'],
  '保存一组应用选择，使用前先看差异。代理应用跟随当前绑定组。': ['Save a set of app choices and review differences before applying. Proxy apps follow the currently bound group.', 'アプリの選択を保存し、適用前に差分を確認します。プロキシ対象は現在のグループに従います。', 'Enregistrez des choix et vérifiez les différences avant application. Les applications proxy suivent le groupe actuellement associé.'],
  '保存不会修改网络。只保存勾选应用的联网方式；临时设置需先结束。': ['Saving does not change the network. Only selected connection modes are saved; end temporary settings first.', '保存してもネットワークは変わりません。選択した接続方式のみ保存します。一時設定は先に終了してください。', 'Enregistrer ne modifie pas le réseau. Seuls les modes sélectionnés sont conservés ; terminez les paramètres temporaires avant.'],
  '{0} 个方案无法读取，原文件已保留。': ['Unreadable scenarios: {0}. Original files were kept.', '{0} 件のシナリオを読み込めません。元のファイルは保持しました。', 'Scénarios illisibles : {0}. Les fichiers originaux ont été conservés.'],
  '{0} 的联网方式': ['Connection mode for {0}', '{0} の接続方式', 'Mode de connexion de {0}'],
  '方案编号无效。': ['Invalid scenario ID.', 'シナリオIDが無効です。', 'Identifiant de scénario invalide.'],
  '方案文件无法安全读取。': ['The scenario file cannot be read safely.', 'シナリオファイルを安全に読み込めません。', 'Le fichier de scénario ne peut pas être lu en sécurité.'],
  '方案已变化，请刷新列表。': ['The scenario changed. Refresh the list.', 'シナリオが変更されました。一覧を更新してください。', 'Le scénario a changé. Actualisez la liste.'],
  '方案编辑已过期，请重新创建。': ['The scenario draft expired. Create it again.', '編集の有効期限が切れました。作成し直してください。', 'Le brouillon a expiré. Recommencez sa création.'],
  '请输入 1 至 60 字的方案名称。': ['Enter a scenario name of 1 to 60 characters.', '1～60文字のシナリオ名を入力してください。', 'Saisissez un nom de scénario de 1 à 60 caractères.'],
  '请选择 1 至 100 个应用。': ['Select 1 to 100 apps.', 'アプリを1～100件選択してください。', 'Sélectionnez de 1 à 100 applications.'],
  '方案不能包含无效应用或临时设置。': ['Scenarios cannot include invalid apps or temporary settings.', '無効なアプリや一時設定は保存できません。', 'Un scénario ne peut pas inclure des applications invalides ou des paramètres temporaires.'],
  '最多保存 20 个方案，请先删除不再使用的方案。': ['Up to 20 scenarios can be saved. Delete unused scenarios first.', '保存できるシナリオは20件までです。不要なものを削除してください。', 'Vous pouvez conserver 20 scénarios. Supprimez d’abord ceux qui sont inutilisés.'],
  '方案名称已存在，请使用其他名称。': ['This scenario name exists. Choose another name.', '同名のシナリオがあります。別の名前を使用してください。', 'Ce nom existe déjà. Choisissez-en un autre.'],
  '临时分流': ['Temporary routing', '一時的な振り分け', 'Routage temporaire'],
  '结束临时分流': ['End temporary routing', '一時設定を終了', 'Terminer le routage temporaire'],
  '这次涉及临时分流，请在应用详情中结束临时设置。': ['This change involves temporary routing. End it in app details.', '一時的な振り分けを含みます。アプリ詳細で一時設定を終了してください。', 'Cette modification inclut un routage temporaire. Terminez-le dans les détails de l’application.'],
  '临时分流记录无效，请核对恢复状态。': ['The temporary routing record is invalid. Check recovery status.', '一時設定の記録が無効です。復旧状態を確認してください。', 'L’enregistrement temporaire est invalide. Vérifiez l’état de restauration.'],
  '临时分流缺少精确程序路径。': ['Temporary routing requires an exact program path.', '一時設定には正確なプログラムパスが必要です。', 'Le routage temporaire exige un chemin de programme exact.'],
  '请选择应用、临时联网方式和有效时长。': ['Choose an app, a temporary connection mode and a valid duration.', 'アプリ、一時的な接続方式、有効な期間を選んでください。', 'Choisissez une application, un mode temporaire et une durée valide.'],
  '请先绑定代理组。': ['Bind a proxy group first.', '先にプロキシグループを関連付けてください。', 'Associez d’abord un groupe proxy.'],
  '临时设置已变化，请刷新后重试。': ['Temporary settings changed. Refresh and try again.', '一時設定が変更されました。更新して再試行してください。', 'Les paramètres temporaires ont changé. Actualisez puis réessayez.'],
  '临时设置尚未到期。': ['The temporary setting has not expired.', '一時設定はまだ期限内です。', 'Le paramètre temporaire n’a pas encore expiré.'],
  '请先结束临时分流，再更换代理策略。': ['End temporary routing before changing the proxy strategy.', 'プロキシ戦略を変更する前に一時設定を終了してください。', 'Terminez le routage temporaire avant de changer la stratégie proxy.'],
  '临时分流守护未就绪，已取消应用。': ['The temporary routing watcher is not ready. No change was applied.', '一時設定の監視が準備できないため、適用を中止しました。', 'La surveillance du routage temporaire n’est pas prête. L’application a été annulée.'],
  '恢复时间：{0}': ['Restore at: {0}', '復元予定：{0}', 'Restauration prévue : {0}'],
  '恢复为：{0}': ['Restore to: {0}', '復元先：{0}', 'Rétablir : {0}'],
  '调整期限': ['Adjust duration', '期間を調整', 'Modifier la durée'],
  '设置期限': ['Set duration', '期間を設定', 'Définir la durée'],
  '到期待恢复': ['Expired, recovery pending', '期限切れ・復元待ち', 'Expiré, restauration en attente'],
  '临时设置中': ['Temporary setting active', '一時設定中', 'Paramètre temporaire actif'],
  '现在恢复原选择': ['Restore previous choice now', '元の選択に今すぐ戻す', 'Rétablir le choix précédent'],
  '恢复原选择': ['Restore previous choice', '元の選択に戻す', 'Rétablir le choix précédent'],
  '应用临时分流': ['Apply temporary routing', '一時設定を適用', 'Appliquer le routage temporaire'],
  '临时联网方式': ['Temporary connection mode', '一時的な接続方式', 'Mode de connexion temporaire'],
  '持续时间': ['Duration', '期間', 'Durée'],
  '{0} 分钟': ['{0} minutes', '{0} 分', '{0} minutes'],
  '只影响这个应用。中途手动改选会取消期限；续期仍恢复最初选择。': ['Only this app is affected. A manual change cancels the timer; extending it keeps the original restore choice.', 'このアプリだけが対象です。途中で手動変更すると期限は解除されます。延長しても最初の選択に戻ります。', 'Seule cette application est concernée. Une modification manuelle annule le délai ; une prolongation conserve le choix initial à rétablir.'],
  '后台到期恢复': ['Background recovery at expiry', '期限後にバックグラウンドで復元', 'Restauration en arrière-plan à l’expiration'],
  '关闭窗口或退出界面后仍由独立守护处理。重启电脑后需打开 AppRoute；内核离线或恢复检查失败时保留当前设置，并显示到期待恢复。': ['An independent watcher continues after the window or app closes. Open AppRoute after a computer restart. If the core is offline or recovery checks fail, current settings are kept and shown as pending recovery.', 'ウィンドウや画面を閉じても独立した監視が継続します。PC再起動後はAppRouteを開いてください。コアがオフライン、または復元確認に失敗した場合、現在の設定を保持し復元待ちと表示します。', 'Une surveillance indépendante continue après la fermeture. Ouvrez AppRoute après un redémarrage du PC. Si le moteur est hors ligne ou si la vérification échoue, les paramètres actuels sont conservés avec une restauration en attente.'],
  '临时期限已到，后台正在核对恢复。无法验证时保留当前设置，请在应用详情查看。': ['The timer expired. Background recovery is being checked. Current settings are kept if verification fails; see app details.', '期限になりました。バックグラウンドで復元を確認しています。検証できない場合は設定を保持します。アプリ詳細を確認してください。', 'Le délai est écoulé. La restauration est en cours de vérification. Si elle échoue, les paramètres sont conservés ; consultez les détails.'],
  '已结束临时分流，新连接仍需验证。': ['Temporary routing ended. New connections still need verification.', '一時設定を終了しました。新しい接続の検証はまだ必要です。', 'Routage temporaire terminé. Les nouvelles connexions restent à vérifier.'],
  '临时分流已应用，新连接仍需验证。': ['Temporary routing applied. New connections still need verification.', '一時設定を適用しました。新しい接続の検証はまだ必要です。', 'Routage temporaire appliqué. Les nouvelles connexions restent à vérifier.'],
  '查看已设置应用': ['View configured apps', '設定済みアプリを表示', 'Voir les applications configurées'],
  '查看正在运行': ['View running apps', '実行中アプリを表示', 'Voir les applications en cours'],
  '查看连接检查': ['View connection checks', '接続チェックを表示', 'Voir les vérifications de connexion'],
  '程序路径已变化，请通过备份预览核对。': ['The program path changed. Review it in a backup preview.', 'プログラムパスが変更されています。バックアップのプレビューで確認してください。', 'Le chemin du programme a changé. Vérifiez-le dans l’aperçu d’une sauvegarde.'],
  '撤销只恢复联网方式，辅助进程重新识别。': ['Undo restores connection choices only. Helper processes are identified again.', '取り消しは接続方式のみを戻します。補助プロセスは再識別されます。', 'L’annulation rétablit uniquement le mode de connexion. Les processus auxiliaires sont identifiés à nouveau.'],
  "操作记录": ["Activity history","操作履歴","Historique des opérations"],
  "手动设置": ["Manual change","手動設定","Modification manuelle"],
  "设置导入": ["Settings import","設定のインポート","Importation des paramètres"],
  "辅助进程补充": ["Helper process update","補助プロセスの追加","Ajout de processus auxiliaires"],
  "撤销操作": ["Undo","取り消し","Annulation"],
  "旧版记录": ["Legacy record","旧バージョンの記録","Ancien enregistrement"],
  "准备中": ["Preparing","準備中","Préparation"],
  "等待确认": ["Awaiting confirmation","確認待ち","En attente de confirmation"],
  "已应用": ["Applied","適用済み","Appliqué"],
  "已自动恢复": ["Automatically restored","自動復元済み","Restauration automatique effectuée"],
  "需要恢复": ["Recovery required","復旧が必要","Restauration nécessaire"],
  "操作记录无法读取。": ["Activity history could not be read.","操作履歴を読み取れません。","Impossible de lire l’historique."],
  "最近 20 条分流事务，仅保存在本机。撤销只恢复分流，不修改应用资料。": ["The latest 20 routing transactions, stored locally. Undo changes routing only, not app details.","直近20件の振り分け処理を端末内に保存します。取り消しは振り分けのみを戻し、アプリ情報は変更しません。","Les 20 dernières opérations de routage, conservées localement. L’annulation ne modifie pas les informations des applications."],
  "有 {0} 条记录无法读取，原文件已保留。": ["{0} records could not be read. Original files were preserved.","{0} 件の記録を読み取れません。元のファイルは保持されています。","{0} enregistrements illisibles. Les fichiers originaux sont conservés."],
  "还没有分流操作记录": ["No routing activity yet","振り分けの操作履歴はありません","Aucune opération de routage"],
  "时间未记录": ["Time not recorded","時刻の記録なし","Heure non enregistrée"],
  "{0} 个应用有变化": ["{0} apps changed","{0} 個のアプリを変更","{0} applications modifiées"],
  "旧记录没有保存字段差异。": ["This legacy record has no field comparison.","この旧記録には項目の差分がありません。","Cet ancien enregistrement ne contient pas de comparaison."],
  "可撤销最近一次修改": ["The latest change can be undone","直前の変更を取り消せます","La dernière modification peut être annulée"],
  "撤销这次修改": ["Undo this change","この変更を取り消す","Annuler cette modification"],
  "确认撤销这次分流修改？": ["Undo this routing change?","この振り分け変更を取り消しますか？","Annuler cette modification de routage ?"],
  "确认撤销": ["Confirm undo","取り消しを確認","Confirmer l’annulation"],
  "将重新校验并应用下面的差异；如果此后已有新修改，会停止撤销。": ["The changes below will be validated and applied. Any later change will prevent undo.","以下の差分を再検証して適用します。その後に変更があれば、取り消しを中止します。","Les différences ci-dessous seront vérifiées puis appliquées. Toute modification ultérieure empêchera l’annulation."],
  "已撤销这次分流修改；新连接仍需验证。": ["Routing change undone. New connections still need verification.","振り分け変更を取り消しました。新しい接続の検証はまだ必要です。","Modification annulée. Les nouvelles connexions restent à vérifier."],
  "这条记录没有完整的成功快照。": ["This record has no complete successful snapshot.","この記録には完全な成功時のスナップショットがありません。","Cet enregistrement n’a pas d’instantané complet de réussite."],
  "请先完成当前分流或恢复。": ["Complete the current routing or recovery operation first.","実行中の振り分けまたは復旧を先に完了してください。","Terminez d’abord l’opération de routage ou de restauration en cours."],
  "此后已有新修改，不能覆盖当前选择。": ["Later changes exist. The current choices will not be overwritten.","その後に変更があります。現在の選択は上書きできません。","Des modifications plus récentes existent. Les choix actuels ne seront pas écrasés."],
  "这次涉及代理策略，请通过策略或备份预览恢复。": ["This change includes the proxy strategy. Restore it through strategy settings or a backup preview.","プロキシ戦略を含む変更です。戦略設定またはバックアップのプレビューから復元してください。","Cette modification inclut la stratégie proxy. Restaurez-la via ses paramètres ou l’aperçu d’une sauvegarde."],
  "自动补充和撤销记录仅供查看。": ["Automatic updates and undo records are read-only.","自動追加と取り消しの記録は閲覧のみです。","Les mises à jour automatiques et les annulations sont en lecture seule."],
  "这次操作不适合单步撤销，请通过备份预览恢复。": ["This operation cannot be undone in one step. Use a backup preview.","この操作は1回で取り消せません。バックアップのプレビューを使用してください。","Cette opération ne peut pas être annulée en une étape. Utilisez l’aperçu d’une sauvegarde."],
  "原记录缺少精确程序路径，请先核对应用。": ["The original record lacks an exact program path. Check the app first.","元の記録に正確なプログラムパスがありません。アプリを確認してください。","Le chemin exact manque dans l’enregistrement d’origine. Vérifiez l’application."],
  "原记录包含系统共享进程，不能重新启用。": ["The original record includes shared system processes and cannot be enabled again.","元の記録に共有システムプロセスが含まれるため、再有効化できません。","L’enregistrement d’origine contient des processus système partagés et ne peut pas être réactivé."],
  "原记录使用多个出口，请通过备份预览恢复。": ["The original record uses multiple outbound routes. Use a backup preview.","元の記録は複数の出口を使用しています。バックアップのプレビューを使用してください。","L’enregistrement d’origine utilise plusieurs sorties. Utilisez l’aperçu d’une sauvegarde."],
  "设置已变化，请刷新操作记录。": ["Settings changed. Refresh activity history.","設定が変更されました。操作履歴を更新してください。","Les paramètres ont changé. Actualisez l’historique."],
  "原程序路径已失效，请先核对应用。": ["The original program path is no longer available. Check the app first.","元のプログラムパスが無効です。アプリを確認してください。","Le chemin du programme d’origine n’est plus disponible. Vérifiez l’application."],
  "操作记录编号无效。": ["Invalid activity record ID.","操作記録のIDが無効です。","Identifiant d’opération invalide."],
  "已确认事务与管理记录不一致，请核对记录。": ["The confirmed transaction differs from the managed records. Check the records.","確認済み処理と管理記録が一致しません。記録を確認してください。","La transaction confirmée diffère des enregistrements gérés. Vérifiez-les."],
  "本机程序": ["Local executable","この端末のプログラム","Programme local"],
  "字段": ["Field","項目","Champ"],
  "未收藏": ["Not starred","未お気に入り","Non favori"],
  "文件大小": ["File size","ファイルサイズ","Taille"],
  "未匹配": ["Unmatched","未一致","Non associé"],
  "有变化": ["Changed","変更あり","Modifié"],
  "无变化": ["Unchanged","変更なし","Inchangé"],
  "语言与策略差异": ["Language and strategy differences","言語と戦略の差分","Différences de langue et de stratégie"],
  "选择本机应用": ["Select a local app","この端末のアプリを選択","Sélectionner une application locale"],
  "确认绑定": ["Confirm mapping","関連付けを確認","Confirmer l’association"],
  "绑定本机应用": ["Map to a local app","ローカルアプリに関連付け","Associer à une application locale"],
  "已手动绑定": ["Manually mapped","手動で関連付け済み","Association manuelle"],
  "{0} 项变化": ["{0} changed fields","{0} 項目の変更","{0} champs modifiés"],
  "请选择本机候选应用。": ["Choose an app from the local candidates.","この端末の候補からアプリを選んでください。","Choisissez une application parmi les candidates locales."],
  "该本机应用已对应其他导入项目。": ["This local app is already mapped to another import entry.","このアプリは別の項目に関連付けられています。","Cette application est déjà associée à une autre entrée."],
  "只修改本次导入预览。绑定后重新勾选；不会立即改变联网方式。": ["Only this preview changes. Select entries again after mapping; routing is not applied yet.","このプレビューのみ変更します。関連付け後に再度選択してください。通信設定はまだ変わりません。","Seul cet aperçu change. Cochez à nouveau les entrées ; le routage n’est pas encore appliqué."],
  "最近发现": ["Recently found","最近見つかったアプリ","Découvertes récentes"],
  "查看新应用": ["View new apps","新しいアプリを見る","Voir les nouvelles applications"],
  "近 7 天新发现的应用": ["Apps first found in the past 7 days","過去 7 日間に見つかったアプリ","Applications découvertes depuis 7 jours"],
  "首次扫描的已有应用不计入。后续新发现的应用保留 7 天记录，不自动设置分流。": ["The initial inventory is excluded. Newly found apps stay here for 7 days; routing is not set automatically.","初回スキャンの既存アプリは含みません。新たに見つかったアプリを 7 日間表示します。分流は自動設定しません。","L’inventaire initial est exclu. Les nouvelles découvertes restent ici 7 jours, sans routage automatique."],
  "列表应用": ["Listed apps","一覧のアプリ","Applications listées"],
  "查看待完善图标": ["Review icons needing attention","要確認のアイコンを見る","Voir les icônes à vérifier"],
  "统计范围": ["Count scope","集計範囲","Périmètre des statistiques"],
  "统计包含当前扫描及手动添加的图标条目，不等于分流应用数。": ["Counts include scanned and manually added icon entries, not routed apps.","現在のスキャンと手動追加のアイコンを集計しています。分流アプリ数とは異なります。","Le total comprend les icônes détectées et ajoutées manuellement, pas les applications routées."],
  "辅助程序可能各有图标；分流列表会合并同一应用的辅助程序。两页数量可能不同。": ["Helpers may have their own icons. Routing combines helpers belonging to one app, so the counts may differ.","補助プログラムには個別のアイコンがあります。分流一覧では同じアプリにまとめるため、件数が異なる場合があります。","Les processus auxiliaires peuvent avoir leurs propres icônes. Le routage les regroupe par application ; les totaux peuvent donc différer."],
  "点击应用名称，再选择“检查这个应用”。": ["Click an app name, then choose Check this app.","アプリ名をクリックし、「このアプリを確認」を選んでください。","Cliquez sur un nom, puis sur Vérifier cette application."],
  "查找或添加应用": ["Find or add an app","アプリの検索・追加","Trouver ou ajouter une application"],
  "检查应用连接": ["Check an app connection","アプリの接続を確認","Vérifier une connexion"],
  "打开恢复工具": ["Open recovery tools","復旧ツールを開く","Ouvrir les outils de restauration"],
  "备份或迁移设置": ["Back up or transfer settings","設定の保存・移行","Sauvegarder ou transférer"],
  "版本更新": ["App updates","アプリの更新","Mises à jour"],
  "收起更新信息": ["Hide updates","更新情報を閉じる","Masquer les mises à jour"],
  "更新通道": ["Update channel","更新チャンネル","Canal de mise à jour"],
  "仅稳定版": ["Stable releases only","安定版のみ","Versions stables uniquement"],
  "包含预览版": ["Include previews","プレビュー版を含む","Inclure les préversions"],
  "检查更新": ["Check for updates","更新を確認","Rechercher des mises à jour"],
  "发现新版本": ["Update available","新しいバージョンがあります","Nouvelle version disponible"],
  "未发现更高的已发布版本。": ["No newer published release was found.","より新しい公開版は見つかりませんでした。","Aucune version publiée plus récente n’a été trouvée."],
  "该通道尚无已发布版本。": ["There are no published releases in this channel.","このチャンネルに公開版はありません。","Aucune version n’est publiée sur ce canal."],
  "当前系统或架构尚无对应安装包。": ["No installer is available for this system or architecture.","この OS またはアーキテクチャ向けのパッケージはありません。","Aucun programme d’installation pour ce système ou cette architecture."],
  "暂时无法检查更新，请稍后重试。": ["Updates could not be checked. Try again later.","更新を確認できません。後でもう一度お試しください。","Impossible de rechercher les mises à jour. Réessayez plus tard."],
  "GitHub 暂时限制请求，请十五分钟后再检查。": ["GitHub has temporarily limited requests. Check again in 15 minutes.","GitHub のリクエスト制限中です。15 分後に再確認してください。","GitHub limite temporairement les requêtes. Réessayez dans 15 minutes."],
  "发布附件尚不完整，暂不提供下载，请稍后检查。": ["Release assets are incomplete. Downloads are unavailable; check again later.","公開ファイルが揃っていません。後でもう一度確認してください。","Les fichiers de la version sont incomplets. Réessayez plus tard."],
  "从 GitHub 项目仓库读取公开发布信息，不上传应用列表或代理配置。": ["Reads public releases from the GitHub project. No app inventory or proxy configuration is uploaded.","GitHub の公開リリース情報を読み取ります。アプリ一覧やプロキシ設定は送信しません。","Lecture des versions publiques sur GitHub, sans envoyer la liste des applications ni la configuration proxy."],
  "最近检查：{0}": ["Last checked: {0}","最終確認：{0}","Dernière vérification : {0}"],
  "发布说明与文件校验": ["Release notes and checksum","リリースノートと検証","Notes de version et empreinte"],
  "发布说明为空，请稍后查看。": ["Release notes are unavailable. Check again later.","リリースノートはまだありません。","Notes de version indisponibles. Consultez-les plus tard."],
  "SHA-256 仅用于文件校验，不能替代发布者签名。": ["SHA-256 checks file integrity; it does not replace publisher signing.","SHA-256 はファイルの整合性を確認します。発行者署名の代わりにはなりません。","SHA-256 vérifie l’intégrité du fichier ; il ne remplace pas la signature de l’éditeur."],
  "备份并下载": ["Back up and download","バックアップしてダウンロード","Sauvegarder et télécharger"],
  "升级前备份": ["Before upgrade","更新前","Avant mise à niveau"],
  "升级前备份已保存，已打开对应安装包下载入口。": ["The pre-upgrade backup is saved and the matching installer download was opened.","更新前のバックアップを保存し、対応パッケージのダウンロードを開きました。","La sauvegarde préalable est enregistrée et le téléchargement du programme adapté a été ouvert."],
  "升级准备未完成，请重新检查；现有设置保持不变。": ["Upgrade preparation failed. Check again; existing settings are unchanged.","更新の準備に失敗しました。設定は変更されていません。再確認してください。","La préparation a échoué. Vérifiez à nouveau ; les paramètres existants sont conservés."],
  "更新通道未能保存，下次将使用默认通道。": ["The channel could not be saved. The default will be used next time.","チャンネルを保存できません。次回は既定値を使います。","Le canal n’a pas pu être enregistré. Le canal par défaut sera utilisé au prochain démarrage."],
  "升级设置核对": ["Upgrade settings check","更新後の設定確認","Vérification des paramètres"],
  "升级前备份已保存，等待安装 {0}。": ["Pre-upgrade backup saved. Waiting for {0} to be installed.","更新前のバックアップを保存しました。{0} のインストール待ちです。","Sauvegarde préalable enregistrée. En attente de l’installation de {0}."],
  "已核对升级前的应用设置，未发现丢失。": ["The previous app settings were checked; none were lost.","更新前のアプリ設定と照合し、欠落はありませんでした。","Les paramètres précédents ont été vérifiés ; aucune perte n’a été détectée."],
  "当前设置与升级前有 {0} 处差异，请在设置与备份中核对。": ["Current settings differ from the pre-upgrade backup in {0} places. Review them in Settings & backups.","更新前と現在の設定に {0} 件の差分があります。「設定とバックアップ」で確認してください。","Les paramètres actuels présentent {0} différences avec la sauvegarde préalable. Consultez Paramètres et sauvegardes."],
  "升级设置暂时无法核对，请在设置与备份中检查。": ["Upgrade settings could not be verified. Review Settings & backups.","更新後の設定を照合できません。「設定とバックアップ」で確認してください。","Impossible de vérifier les paramètres. Consultez Paramètres et sauvegardes."],
  "分流规则已加载，实际新连接仍需验证。": ["Routing rules are loaded. Actual new connections still need verification.","ルールは読み込まれています。実際の新規接続は別途確認が必要です。","Les règles sont chargées. Les nouvelles connexions réelles restent à vérifier."],
  "等待连接内核后核对分流规则。": ["Waiting for the core connection to verify routing rules.","コア接続後にルールを確認します。","En attente du moteur pour vérifier les règles."],
  "分流规则待检查，请查看连接详情。": ["Routing rules need attention. Open connection details.","ルールの確認が必要です。接続詳細をご覧ください。","Les règles sont à vérifier. Consultez les détails de connexion."],
  "不支持的更新通道。": ["Unsupported update channel.","未対応の更新チャンネルです。","Canal de mise à jour non pris en charge."],
  "更新检查已过期，请重新检查。": ["The update check has expired. Check again.","更新確認の有効期限が切れました。再確認してください。","La vérification a expiré. Recommencez."],
  "更新版本无效，请重新检查。": ["Invalid update version. Check again.","更新バージョンが無効です。再確認してください。","Version de mise à jour invalide. Vérifiez à nouveau."],
  "管理记录待核对，请先处理后再创建升级备份。": ["Management records need review before an upgrade backup can be created.","管理記録の照合が必要です。確認してから更新前バックアップを作成してください。","Vérifiez les données de gestion avant de créer une sauvegarde de mise à niveau."],
  "检查这个应用": ["Check this app","このアプリを確認","Vérifier cette application"],
  "应用检查结果": ["App check results","アプリの確認結果","Résultats de vérification"],
  "已观察到 {0} 个组件、{1} 条连接": ["Components observed: {0} · connections: {1}","{0} 個のコンポーネント、{1} 件の接続を確認","Composants observés : {0} · connexions : {1}"],
  "最近观察：{0}": ["Last observed: {0}","最終確認：{0}","Dernière observation : {0}"],
  "其余组件暂未观察到联网，仅核对进入 Clash 的连接。": ["Other components have not been observed. Only connections entering Clash are checked.","他のコンポーネントは未確認です。Clash に入った接続のみ確認します。","Les autres composants n’ont pas été observés. Seules les connexions passant par Clash sont vérifiées."],
  "连接样本": ["Connection samples","接続サンプル","Échantillons de connexions"],
  "相同组件、目标和出口已合并。样本用于解释，不代表全部流量。": ["Matching components, destinations and routes are grouped. Samples do not represent all traffic.","同じコンポーネント・宛先・経路をまとめています。全通信を示すものではありません。","Les composants, destinations et sorties identiques sont regroupés. Ces échantillons ne représentent pas tout le trafic."],
  "样本 {0} 条": ["{0} samples","サンプル {0} 件","{0} échantillons"],
  "最近建立：{0}": ["Last started: {0}","最終接続開始：{0}","Dernière ouverture : {0}"],
  "AppRoute 专属规则": ["AppRoute rule","AppRoute 専用ルール","Règle AppRoute"],
  "其他规则或尚未匹配": ["Other rule or not matched","別のルールまたは未一致","Autre règle ou aucune correspondance"],
  "已观察连接": ["Connection observed","接続を確認","Connexion observée"],
  "暂未观察": ["Not yet observed","未確認","Pas encore observé"],
  "待观察": ["Awaiting observation","確認待ち","En attente d’observation"],
  "需检查": ["Needs attention","確認が必要","À vérifier"],
  "内核连接": ["Core connection","コア接続","Connexion au moteur"],
  "应用运行": ["App process","アプリの実行","Exécution de l’application"],
  "连接观察": ["Observed connections","接続の確認","Observation des connexions"],
  "实际出口": ["Observed route","実際の経路","Sortie observée"],
  "控制接口可读取，不代表所有节点可用。": ["The control interface responds; node availability is separate.","制御 API に接続できています。ノードの利用可否とは別です。","L’interface de contrôle répond ; la disponibilité des nœuds est distincte."],
  "请启动 Clash Party，并检查控制接口连接。": ["Start Clash Party and check its control interface.","Clash Party を起動し、制御 API の接続を確認してください。","Démarrez Clash Party et vérifiez son interface de contrôle."],
  "暂时无法读取运行状态，请重试。": ["Process status is unavailable. Please retry.","実行状態を取得できません。再試行してください。","État d’exécution indisponible. Réessayez."],
  "已找到主程序或已识别的辅助进程。": ["The main app or a recognized helper is running.","メインアプリまたは認識済みの補助プロセスが実行中です。","L’application ou un processus auxiliaire reconnu est en cours d’exécution."],
  "请打开该应用，并让它建立新连接。": ["Open this app and create a new connection.","アプリを開き、新しい接続を開始してください。","Ouvrez l’application et établissez une nouvelle connexion."],
  "当前修改仍在检查，请等待确认或恢复。": ["The change is being checked. Wait for confirmation or recovery.","変更を確認中です。確定または復旧をお待ちください。","La modification est en cours de vérification. Attendez la confirmation ou la restauration."],
  "当前沿用 Clash Party 原有规则。": ["This app follows the existing Clash Party rules.","Clash Party の既存ルールに従っています。","L’application suit les règles existantes de Clash Party."],
  "已确认 AppRoute 专属规则加载。": ["AppRoute rules are loaded.","AppRoute 専用ルールの読み込みを確認しました。","Les règles AppRoute sont chargées."],
  "规则尚未确认，请查看连接详情。": ["Rules need checking. Open connection details.","ルールは未確認です。接続詳細をご覧ください。","Les règles restent à vérifier. Consultez les détails de connexion."],
  "已观察到进入内核的新连接。": ["New connections entering the core were observed.","コアに入る新しい接続を確認しました。","De nouvelles connexions passant par le moteur ont été observées."],
  "尚未观察到新连接；未进入 Clash 的流量无法在此验证。": ["No new connection observed. Traffic outside Clash cannot be verified here.","新しい接続は未確認です。Clash を通らない通信は確認できません。","Aucune nouvelle connexion observée. Le trafic hors de Clash ne peut pas être vérifié ici."],
  "等待新连接后再核对出口。": ["Waiting for a new connection to verify the route.","新しい接続を待って経路を確認します。","En attente d’une nouvelle connexion pour vérifier la sortie."],
  "存在不符合当前设置的连接，请核对规则。": ["Some connections do not match the settings. Check the rules.","設定に一致しない接続があります。ルールを確認してください。","Certaines connexions ne correspondent pas aux paramètres. Vérifiez les règles."],
  "仍有旧节点连接，请在应用内重新连接后检查。": ["Existing connections use an old node. Reconnect within the app and check again.","以前のノードへの接続が残っています。アプリ内で再接続して確認してください。","Des connexions utilisent encore un ancien nœud. Reconnectez-vous dans l’application puis vérifiez."],
  "已观察连接符合设置，其余组件仍待观察。": ["Observed connections match the settings; other components remain unobserved.","確認済みの接続は設定に一致しています。他のコンポーネントは未確認です。","Les connexions observées correspondent aux paramètres ; les autres composants restent à observer."],
  "请在应用内重新播放或刷新，再检查；无需先恢复全部分流。": ["Play or refresh within the app, then check again. A full routing reset is not required first.","アプリ内で再生または更新し、再確認してください。先に全ルールを復旧する必要はありません。","Relancez la lecture ou actualisez dans l’application, puis vérifiez. Une réinitialisation globale n’est pas nécessaire."],
  "设置或连接已变化，请重新检查。": ["Settings or connection changed. Check again.","設定または接続が変わりました。再確認してください。","Les paramètres ou la connexion ont changé. Vérifiez à nouveau."],
  "正在加载页面…": ["Loading…", "読み込み中…", "Chargement…"],
  "页面加载失败，请重试；其他页面和恢复入口仍可使用。": ["This view could not load. Retry; other pages and recovery remain available.", "画面を読み込めません。再試行してください。他の画面と復旧機能は引き続き利用できます。", "Cette vue n’a pas pu être chargée. Réessayez ; les autres pages et la restauration restent disponibles."],
  "本机备份": ["Local backups","ローカルバックアップ","Sauvegardes locales"],
  "手动备份": ["Manual backup","手動バックアップ","Sauvegarde manuelle"],
  "导入前备份": ["Before import","インポート前","Avant import"],
  "分流历史": ["Routing history","振り分け履歴","Historique du routage"],
  "备份范围": ["Backup scope","バックアップの範囲","Contenu des sauvegardes"],
  "手动与导入前备份包含资料、收藏、语言和策略；分流历史仅含应用规则与策略。恢复先预览，不直接覆盖 Clash 配置。": ["Manual and pre-import backups include details, favorites, language and strategy. Routing history contains rules and strategy only. Restoration opens a preview and does not overwrite the Clash configuration.","手動・インポート前バックアップには情報、お気に入り、言語、戦略が含まれます。振り分け履歴はルールと戦略のみです。復元前にプレビューし、Clash設定を直接上書きしません。","Les sauvegardes manuelles et préalables incluent informations, favoris, langue et stratégie. L’historique contient uniquement règles et stratégie. La restauration ouvre un aperçu sans écraser la configuration Clash."],
  "选择一个时间点，预览后再恢复。": ["Choose a point in time, then preview before restoring.","時点を選び、プレビューしてから復元します。","Choisissez une date, puis prévisualisez la restauration."],
  "立即备份": ["Back up now","今すぐバックアップ","Sauvegarder maintenant"],
  "备份已创建": ["Backup created","バックアップを作成しました","Sauvegarde créée"],
  "备份已删除": ["Backup deleted","バックアップを削除しました","Sauvegarde supprimée"],
  "备份列表无法读取，请重试。": ["Could not read backups. Please retry.","バックアップ一覧を読み取れません。再試行してください。","Impossible de lire les sauvegardes. Réessayez."],
  "备份操作失败，请刷新后重试。": ["Backup operation failed. Refresh and retry.","バックアップ操作に失敗しました。一覧を更新して再試行してください。","Échec de l’opération. Actualisez puis réessayez."],
  "删除这份备份？": ["Delete this backup?","このバックアップを削除しますか？","Supprimer cette sauvegarde ?"],
  "只删除所选备份文件，当前分流和离线恢复工具保持不变。": ["Only the selected backup is deleted. Current routing and the offline recovery tool are preserved.","選択したバックアップのみを削除します。現在の振り分けとオフライン復旧ツールは保持されます。","Seule cette sauvegarde sera supprimée. Le routage actuel et l’outil de restauration hors ligne sont conservés."],
  "删除备份": ["Delete backup","バックアップを削除","Supprimer la sauvegarde"],
  "暂无备份，可以先保存当前设置。": ["No backups yet. Save your current settings to begin.","バックアップはまだありません。現在の設定を保存できます。","Aucune sauvegarde. Commencez par enregistrer vos paramètres."],
  "备份时间": ["Backup time","バックアップ日時","Date de sauvegarde"],
  "无法读取": ["Unreadable","読み取り不可","Illisible"],
  "可恢复": ["Ready to restore","復元可能","Restaurable"],
  "未完成事务": ["Unfinished operation","未完了の操作","Opération inachevée"],
  "预览恢复": ["Preview restore","復元をプレビュー","Prévisualiser"],
  "分流历史保留最近 20 份；手动与导入前备份由你清理。损坏或未完成的记录不能直接恢复。": ["The latest 20 routing snapshots are retained. Manage manual and pre-import backups yourself. Damaged or unfinished records cannot be restored directly.","振り分け履歴は最新20件を保持します。手動・インポート前バックアップは自分で整理できます。破損した記録や未完了の記録は直接復元できません。","Les 20 derniers instantanés de routage sont conservés. Gérez les sauvegardes manuelles et préalables vous-même. Les enregistrements endommagés ou inachevés ne peuvent pas être restaurés directement."],
  "设置与备份": ["Settings & backups","設定とバックアップ","Paramètres et sauvegardes"],
  "导入前先预览，已有设置由你决定是否替换。": ["Preview first. Choose whether to replace existing settings.","プレビューで既存の設定を置き換えるか選べます。","Prévisualisez et choisissez les paramètres à remplacer."],
  "迁移设置": ["Transfer settings","設定の移行","Transférer les paramètres"],
  "保存应用选择、收藏、语言和代理策略。文件包含本机程序路径，请妥善保管。": ["Save app choices, favorites, language and proxy strategy. The file contains local app paths; keep it private.","アプリの選択、お気に入り、言語、プロキシ戦略を保存します。ローカルパスを含むため安全に保管してください。","Enregistrez applications, favoris, langue et stratégie proxy. Le fichier contient des chemins locaux ; conservez-le en privé."],
  "导出设置": ["Export settings","設定をエクスポート","Exporter les paramètres"],
  "导入设置": ["Import settings","設定をインポート","Importer les paramètres"],
  "设置已导出": ["Settings exported","設定をエクスポートしました","Paramètres exportés"],
  "导入预览": ["Import preview","インポートのプレビュー","Aperçu de l’importation"],
  "仅导入资料": ["Import details only","情報のみインポート","Importer les informations"],
  "导入并应用": ["Import and apply","インポートして適用","Importer et appliquer"],
  "来源时间：{0}": ["Saved at: {0}","保存日時：{0}","Date de sauvegarde : {0}"],
  "已有分流默认不勾选；路径不匹配的应用不会按名称猜测。每次最多选择 100 个。": ["Configured apps are unchecked by default. Apps match by exact path, never by name. Select up to 100 at a time.","設定済みアプリは初期状態では未選択です。名前ではなく正確なパスで照合します。一度に100件まで選択できます。","Les applications configurées ne sont pas cochées par défaut. La correspondance utilise le chemin exact, jamais le nom. Maximum : 100 par importation."],
  "代理应用默认跟随当前组：{0}": ["Proxy apps follow the current group by default: {0}","プロキシアプリは既定で現在のグループに従います：{0}","Par défaut, les applications proxy suivent le groupe actuel : {0}"],
  "应用入口端口": ["Application port","アプリの入口ポート","Port de l’application"],
  "同时恢复上游选择": ["Also restore the upstream selection","上流の選択も復元する","Restaurer aussi le choix du proxy amont"],
  "恢复上游会影响所有使用上游的应用。": ["Restoring the upstream affects all apps that use it.","上流の復元は、それを使用するすべてのアプリに適用されます。","Le proxy amont restauré s’appliquera à toutes les applications qui l’utilisent."],
  "同时恢复文件中的代理策略": ["Also restore the saved proxy strategy","保存されたプロキシ戦略も復元","Restaurer aussi la stratégie proxy"],
  "恢复代理策略还会更新当前 {0} 个代理应用的跟随组。": ["Restoring the strategy also changes the group for {0} existing proxy apps.","戦略の復元により、既存のプロキシアプリ{0}件のグループも変わります。","La restauration modifie aussi le groupe de {0} applications proxy existantes."],
  "同时恢复显示语言：{0}": ["Also restore display language: {0}","表示言語も復元：{0}","Restaurer aussi la langue : {0}"],
  "导入前自动备份。不导入订阅、系统代理或旧的连接验证结果。": ["A backup is created before import. Subscriptions, system proxy and old connection evidence are not imported.","インポート前に自動バックアップします。サブスクリプション、システムプロキシ、過去の接続検証結果は移行しません。","Une sauvegarde précède l’importation. Les abonnements, le proxy système et les anciennes preuves de connexion sont exclus."],
  "请在桌面应用中管理设置与备份。": ["Manage settings and backups in the desktop app.","デスクトップアプリで設定とバックアップを管理してください。","Gérez les paramètres et sauvegardes dans l’application de bureau."],
  "当前": ["Current","現在","Actuel"],
  "导入后": ["Imported","インポート後","Après importation"],
  "匹配结果": ["Match","照合結果","Correspondance"],
  "缺少程序路径": ["Missing app path","アプリのパスがありません","Chemin de l’application manquant"],
  "已有设置，默认保留": ["Configured · kept by default","設定済み・既定で保持","Configuré · conservé par défaut"],
  "可导入": ["Ready to import","インポート可能","Importation possible"],
  "应用所选分流设置？": ["Apply selected routing settings?","選択した振り分け設定を適用しますか？","Appliquer les règles sélectionnées ?"],
  "仅修改勾选应用的联网方式，未勾选应用保持原样。失败时沿用现有恢复保护。": ["Only selected apps change. Other apps stay unchanged. Existing recovery protection handles failures.","選択したアプリだけ変更します。他のアプリは保持し、失敗時は既存の復元保護が働きます。","Seules les applications sélectionnées changent. Les autres restent intactes. La protection de restauration existante reste active."],
  "所选设置已导入，分流规则已就绪；新连接仍需验证。": ["Selected settings imported; routing rules are ready. New connections still require verification.","選択した設定をインポートし、ルールを準備しました。新しい接続は引き続き検証が必要です。","Paramètres importés, règles prêtes. Les nouvelles connexions doivent encore être vérifiées."],
  "应用资料与收藏已导入，现有分流保持不变。": ["App details and favorites imported. Existing routing is unchanged.","アプリ情報とお気に入りをインポートしました。既存の振り分けは変更していません。","Informations et favoris importés. Le routage existant reste inchangé."],
  "导入失败，请重新预览。": ["Import failed. Preview again.","インポートに失敗しました。再度プレビューしてください。","Échec de l’importation. Relancez l’aperçu."],
  "导出失败，请重试。": ["Export failed. Try again.","エクスポートに失敗しました。再試行してください。","Échec de l’exportation. Réessayez."],
  "本机未找到对应路径，请先扫描或添加应用。": ["No matching local path. Scan or add the app first.","一致するローカルパスがありません。先にアプリをスキャンまたは追加してください。","Aucun chemin local correspondant. Analysez ou ajoutez l’application."],
  "该应用属于受保护或共享进程，不能导入分流设置。": ["This protected or shared process cannot receive imported routing.","保護対象または共有プロセスのため振り分けをインポートできません。","Ce processus protégé ou partagé ne peut pas recevoir de routage importé."],
  "设置已变化，请重新预览。": ["Settings changed. Preview again.","設定が変更されました。再度プレビューしてください。","Les paramètres ont changé. Relancez l’aperçu."],
  "导入预览已过期，请重新选择文件。": ["Import preview expired. Select the file again.","プレビューの期限が切れました。ファイルを選び直してください。","L’aperçu a expiré. Sélectionnez à nouveau le fichier."],
  "请选择有效的导入项目，一次最多 100 个应用。": ["Select valid entries, up to 100 apps at a time.","有効な項目を一度に100件まで選択してください。","Sélectionnez des entrées valides, 100 applications maximum."],
  "设置文件过大，最多支持 2 MB。": ["Settings files must be no larger than 2 MB.","設定ファイルは2 MB以下にしてください。","Le fichier de paramètres doit faire au maximum 2 Mo."],
  "不是支持的 AppRoute 设置文件。": ["This is not a supported AppRoute settings file.","対応するAppRoute設定ファイルではありません。","Ce fichier de paramètres AppRoute n’est pas pris en charge."],
  "设置文件的时间格式无效。": ["Invalid settings timestamp.","設定の日時形式が無効です。","Date des paramètres invalide."],
  "设置文件含有无效的应用资料。": ["The file contains invalid app details.","ファイルに無効なアプリ情報があります。","Le fichier contient des informations d’application invalides."],
  "设置文件含有重复的应用路径。": ["The file contains duplicate app paths.","アプリのパスが重複しています。","Le fichier contient des chemins d’application en double."],
  "设置文件的显示语言无效。": ["Invalid display language in the file.","ファイルの表示言語が無効です。","Langue d’affichage invalide dans le fichier."],
  "设置文件的代理失效策略无效。": ["Invalid proxy failure policy in the file.","ファイルのプロキシ障害時ポリシーが無効です。","Politique de panne proxy invalide dans le fichier."],
  "设置文件不是有效的 JSON。": ["The settings file is not valid JSON.","設定ファイルは有効なJSONではありません。","Le fichier de paramètres n’est pas un JSON valide."],
  "请等待分流操作或恢复检查完成。": ["Wait for routing or recovery checks to finish.","振り分け操作または復元チェックの完了をお待ちください。","Attendez la fin du routage ou des vérifications de restauration."],
  "文件中没有可恢复的代理策略。": ["No proxy strategy is available in this file.","このファイルに復元可能なプロキシ戦略はありません。","Ce fichier ne contient pas de stratégie proxy à restaurer."],
  "文件中没有可恢复的显示语言。": ["No display language is available in this file.","このファイルに復元可能な表示言語はありません。","Ce fichier ne contient pas de langue à restaurer."],
  "应用路径已失效，请重新预览。": ["The app path is no longer available. Preview again.","アプリのパスが無効になりました。再度プレビューしてください。","Le chemin n’est plus disponible. Relancez l’aperçu."],
  "同时应用的项目超过 100 个，请分批导入或单独恢复代理策略。": ["More than 100 apps would change. Import in batches or restore the strategy separately.","変更対象が100件を超えます。分割してインポートするか、戦略を別に復元してください。","Plus de 100 applications seraient modifiées. Importez par lots ou restaurez la stratégie séparément."],
  "应用资料保存失败；已保留导入前备份，请重新预览后重试。": ["App details could not be saved. The pre-import backup is retained; preview again before retrying.","アプリ情報を保存できませんでした。インポート前のバックアップは保持されています。再度プレビューして再試行してください。","Les informations n’ont pas pu être enregistrées. La sauvegarde préalable est conservée ; relancez l’aperçu avant de réessayer."],
  "显示语言未能恢复，请在语言菜单重新选择。": ["Display language could not be restored. Choose it in the language menu.","表示言語を復元できませんでした。言語メニューで選び直してください。","La langue n’a pas pu être restaurée. Sélectionnez-la dans le menu des langues."],
  "应用资料已变化，请重新读取后再保存。": ["App details changed. Reload them before saving.","アプリ情報が変わりました。読み直してから保存してください。","Les informations ont changé. Rechargez-les avant d’enregistrer."],
  "备份编号无效。": ["Invalid backup ID.","バックアップIDが無効です。","Identifiant de sauvegarde invalide."],
  "备份文件无法安全读取。": ["The backup file cannot be read safely.","バックアップファイルを安全に読み取れません。","Le fichier de sauvegarde ne peut pas être lu en sécurité."],
  "备份已变化或属于未完成事务，请刷新列表。": ["The backup changed or belongs to an unfinished operation. Refresh the list.","バックアップが変更されたか、未完了の操作に属します。一覧を更新してください。","La sauvegarde a changé ou appartient à une opération inachevée. Actualisez la liste."],
  "规则已就绪": ["Rules ready", "ルール準備完了", "Règles prêtes"],
  "规则已写入并在内核加载，尚未观察到新连接。打开应用并建立新连接后才能验证实际出口；现有连接不会自动切换。": ["Rules are loaded in the core; no new connection has been observed yet. Open the app and create a new connection to verify its route. Existing connections do not switch automatically.", "ルールはコアに読み込み済みですが、新しい接続はまだ観測されていません。アプリで新しく接続すると経路を検証できます。既存の接続は自動で切り替わりません。", "Les règles sont chargées dans le moteur, mais aucune nouvelle connexion n’a encore été observée. Ouvrez l’application et établissez une nouvelle connexion pour vérifier sa route. Les connexions existantes ne changent pas automatiquement."],
  "上次自检 · {0}": ["Last check · {0}", "前回のチェック · {0}", "Dernière vérification · {0}"],
  "连接或配置已变化，请重新检查": ["Connection or configuration changed. Run the checks again.", "接続または設定が変わりました。再チェックしてください。", "La connexion ou la configuration a changé. Relancez les vérifications."],
  "结果已过期，请重新检查": ["Results have expired. Run the checks again.", "結果の有効期限が切れました。再チェックしてください。", "Les résultats ont expiré. Relancez les vérifications."],
  "上次结果：通过 {0}/{1} 项": ["Previous results: {0}/{1} passed", "前回の結果：{0}/{1} 合格", "Résultats précédents : {0}/{1} réussies"],
  "构建于 {0}": ["Built on {0}", "ビルド日時 {0}", "Compilé le {0}"],
  "项目主页": ["Project", "プロジェクト", "Projet"],
  "反馈问题": ["Report an issue", "問題を報告", "Signaler un problème"],
  "复制版本信息": ["Copy version info", "バージョン情報をコピー", "Copier la version"],
  "版本信息已复制": ["Version information copied", "バージョン情報をコピーしました", "Informations de version copiées"],
  "复制失败，请稍后重试。": ["Could not copy. Please try again.", "コピーできませんでした。再試行してください。", "Copie impossible. Réessayez."],
  "无法打开链接，请稍后重试。": ["Could not open the link. Please try again.", "リンクを開けませんでした。再試行してください。", "Impossible d’ouvrir le lien. Réessayez."],
  "连接方式": ["Connection", "接続方法", "Connexion"],
  "代理组": ["Proxy group", "プロキシグループ", "Groupe proxy"],
  "内核已连接": ["Core connected", "コアに接続済み", "Moteur connecté"],
  "连接异常": ["Connection issue", "接続エラー", "Problème de connexion"],
  "本机控制接口": ["Local control interface", "ローカル制御インターフェース", "Interface de contrôle locale"],
  "自检通过 {0}/{1} 项": ["Checks passed: {0}/{1}", "チェック合格：{0}/{1}", "Vérifications réussies : {0}/{1}"],
  "关于 AppRoute": ["About AppRoute", "AppRoute について", "À propos d’AppRoute"],
  "预览版": ["Preview", "プレビュー版", "Aperçu"],
  "关于": ["About", "このアプリについて", "À propos"],
  "当前为集成测试版，尚未发布稳定版本。": ["This is an integration preview. A stable version has not been released.", "統合テスト版です。安定版はまだリリースされていません。", "Ceci est une version de test d’intégration. Aucune version stable n’a encore été publiée."],
  "系统共享进程不能设置专属分流，请选择具体应用；已有设置可切回按 Clash 规则。": [
    "Shared system processes cannot have dedicated routing. Select a specific app; existing settings can be returned to Clash rules.",
    "共有システムプロセスには専用ルールを設定できません。個別のアプリを選択してください。既存の設定は Clash ルールに戻せます。",
    "Les processus système partagés ne peuvent pas recevoir de règles dédiées. Sélectionnez une application ; les réglages existants peuvent revenir aux règles Clash."
  ],
  "应用管理": [
    "Applications",
    "アプリ管理",
    "Applications"
  ],
  "分流规则": [
    "Routing rules",
    "振り分けルール",
    "Règles de routage"
  ],
  "使用帮助": [
    "Help",
    "ヘルプ",
    "Aide"
  ],
  "图标管理": [
    "Icon library",
    "アイコン管理",
    "Bibliothèque d’icônes"
  ],
  "请先在上方绑定 Clash Party 代理组，所有代理应用会共用它。": [
    "Select a Clash Party group above first. All proxy apps will follow it.",
    "先に上部で Clash Party のグループを選択してください。プロキシを使うアプリはこのグループに従います。",
    "Choisissez d’abord un groupe Clash Party. Toutes les applications utilisant le proxy le suivront."
  ],
  "AppRoute-设置记录.json": [
    "AppRoute-settings.json",
    "AppRoute-settings.json",
    "AppRoute-parametres.json"
  ],
  "已导出当前设置记录；连接验证状态请以页面为准": [
    "Settings exported. Check the app for connection verification.",
    "設定をエクスポートしました。接続の検証状態は画面で確認してください。",
    "Paramètres exportés. Consultez l’application pour la vérification des connexions."
  ],
  "从列表移除「{0}」？": [
    "Remove “{0}” from the list?",
    "「{0}」を一覧から削除しますか？",
    "Retirer « {0} » de la liste ?"
  ],
  "只从当前列表移除；重新扫描后本机应用会再次出现。不会卸载软件。": [
    "This only removes the list entry. Scanning may find it again. The software is not uninstalled.",
    "一覧からのみ削除します。再スキャンで再表示される場合があります。アンインストールはしません。",
    "Seule l’entrée est retirée. Une analyse peut la retrouver. Le logiciel reste installé."
  ],
  "移除": [
    "Remove",
    "削除",
    "Retirer"
  ],
  "保留": [
    "Keep",
    "残す",
    "Conserver"
  ],
  "查看 Clash Party 连接状态": [
    "View Clash Party connection status",
    "Clash Party の接続状態を表示",
    "Voir l’état de connexion à Clash Party"
  ],
  "已连接": [
    "Connected",
    "接続済み",
    "Connecté"
  ],
  "连接中断": [
    "Connection lost",
    "接続が切れました",
    "Connexion interrompue"
  ],
  "未连接": [
    "Disconnected",
    "未接続",
    "Déconnecté"
  ],
  "正在连接…": [
    "Connecting…",
    "接続中…",
    "Connexion…"
  ],
  "AppRoute · 预览版": [
    "AppRoute · Preview",
    "AppRoute · プレビュー",
    "AppRoute · Aperçu"
  ],
  "桌面应用": [
    "Desktop app",
    "デスクトップ版",
    "Application de bureau"
  ],
  "关闭窗口会收至托盘。右键托盘图标可退出；离线恢复入口独立运行。": [
    "Closing the window minimizes to the tray. Right-click the tray icon to quit. Offline recovery runs independently.",
    "ウィンドウを閉じるとトレイに格納します。終了はトレイの右クリックから。オフライン復旧は独立して動作します。",
    "Fermer la fenêtre réduit l’application dans la zone de notification. Faites un clic droit pour quitter. La restauration hors ligne est indépendante."
  ],
  "当前为开发预览。正式桌面入口从本地程序启动。": [
    "This is a development preview. Launch the installed app for the desktop version.",
    "開発用プレビューです。デスクトップ版はインストールしたアプリから起動してください。",
    "Ceci est un aperçu de développement. Lancez l’application installée pour la version de bureau."
  ],
  "打开导航": [
    "Open navigation",
    "ナビゲーションを開く",
    "Ouvrir la navigation"
  ],
  "工作空间": [
    "Workspace",
    "ワークスペース",
    "Espace de travail"
  ],
  "开发预览": [
    "Development preview",
    "開発プレビュー",
    "Aperçu de développement"
  ],
  "为常用应用选择联网方式。": [
    "Choose how your everyday apps connect.",
    "よく使うアプリの接続方法を選びます。",
    "Choisissez la connexion de vos applications habituelles."
  ],
  "添加应用": [
    "Add app",
    "アプリを追加",
    "Ajouter une application"
  ],
  "扫描应用": [
    "Scan apps",
    "アプリをスキャン",
    "Analyser les applications"
  ],
  "重试扫描": [
    "Retry scan",
    "再スキャン",
    "Relancer l’analyse"
  ],
  "发现 {0} 个新应用，已加入全部应用，联网方式沿用原有规则。": [
    "Found {0} new apps in All apps. Their existing routing rules are unchanged.",
    "新しいアプリを {0} 件「すべて」に追加しました。接続には従来のルールを使います。",
    "{0} nouvelles applications ajoutées à « Toutes ». Leurs règles existantes sont conservées."
  ],
  "查看全部": [
    "View all",
    "すべて表示",
    "Tout voir"
  ],
  "我的应用": [
    "My apps",
    "マイアプリ",
    "Mes applications"
  ],
  "正在运行": [
    "Running",
    "実行中",
    "En cours"
  ],
  "全部应用": [
    "All apps",
    "すべて",
    "Toutes"
  ],
  "搜索结果": [
    "Search results",
    "検索結果",
    "Résultats"
  ],
  "搜索全部应用": [
    "Search all apps",
    "すべてのアプリを検索",
    "Rechercher une application"
  ],
  "全部应用中找到 {0} 项": [
    "{0} matches across all apps",
    "すべてのアプリから {0} 件見つかりました",
    "{0} résultats dans toutes les applications"
  ],
  "收藏 + 已设分流": [
    "Favorites + configured apps",
    "お気に入り＋振り分け設定済み",
    "Favoris + applications configurées"
  ],
  "当前运行的应用": [
    "Currently running apps",
    "現在実行中のアプリ",
    "Applications en cours d’exécution"
  ],
  "本机 {0} 个应用": [
    "{0} apps on this device",
    "この端末のアプリ {0} 件",
    "{0} applications sur cet appareil"
  ],
  "搜索范围": [
    "Search scope",
    "検索対象",
    "Portée de la recherche"
  ],
  "应用列表": [
    "Application list",
    "アプリ一覧",
    "Liste des applications"
  ],
  "按名称、主进程、辅助进程和路径搜索全部应用，不受当前标签或系统工具折叠限制。下方筛选条件仍生效。": [
    "Search all apps by name, main or helper process, and path, regardless of the current tab or collapsed system tools. Other filters still apply.",
    "タブやシステムツールの折りたたみに関係なく、名前・主プロセス・補助プロセス・パスから全アプリを検索します。他のフィルターは有効です。",
    "La recherche couvre les noms, processus et chemins de toutes les applications, quel que soit l’onglet. Les autres filtres restent actifs."
  ],
  "“我的应用”包含你收藏的应用，以及已设置直接联网或跟随代理组的应用，不根据使用频率猜测。": [
    "My apps includes favorites and apps set to Direct or Follow group. It does not estimate usage frequency.",
    "マイアプリには、お気に入りと「直接接続」「グループに従う」を設定したアプリが入ります。使用頻度は推測しません。",
    "Mes applications regroupe les favoris et les applications en connexion directe ou suivant un groupe. Ce n’est pas un classement d’utilisation."
  ],
  "可在“更多”或应用详情中收藏，不改变联网方式。新安装的软件自动加入“全部应用”，也可手动扫描。": [
    "Add favorites from More or App details without changing routing. New apps appear in All apps automatically; manual scanning is also available.",
    "「その他」やアプリ詳細でお気に入りに追加できます。接続設定は変わりません。新しいアプリは自動検出され、手動スキャンも可能です。",
    "Ajoutez des favoris via le menu ou les détails, sans changer le routage. Les nouvelles applications sont détectées automatiquement ; l’analyse manuelle reste disponible."
  ],
  "只看收藏": [
    "Favorites only",
    "お気に入りのみ",
    "Favoris uniquement"
  ],
  "联网方式筛选": [
    "Filter connection method",
    "接続方法で絞り込み",
    "Filtrer par connexion"
  ],
  "全部联网方式": [
    "All connection methods",
    "すべての接続方法",
    "Toutes les connexions"
  ],
  "应用分类筛选": [
    "Filter app category",
    "カテゴリで絞り込み",
    "Filtrer par catégorie"
  ],
  "所有分类": [
    "All categories",
    "すべてのカテゴリ",
    "Toutes les catégories"
  ],
  "筛选：": [
    "Filters: ",
    "絞り込み：",
    "Filtres : "
  ],
  "已收藏": [
    "Favorited",
    "お気に入り",
    "Favori"
  ],
  "清除筛选": [
    "Clear filters",
    "絞り込みを解除",
    "Effacer les filtres"
  ],
  "重试": [
    "Retry",
    "再試行",
    "Réessayer"
  ],
  "已选择": [
    "Selected ",
    "選択済み ",
    "Sélection : "
  ],
  "个应用": [
    " apps",
    " アプリ",
    " applications"
  ],
  "已加入我的应用，联网方式保持不变": [
    "Added to My apps. Routing is unchanged.",
    "マイアプリに追加しました。接続設定は変わりません。",
    "Ajouté à Mes applications. Le routage est inchangé."
  ],
  "加入收藏": [
    "Add to favorites",
    "お気に入りに追加",
    "Ajouter aux favoris"
  ],
  "批量应用连接方式": [
    "Set connection method",
    "接続方法を一括設定",
    "Définir la connexion"
  ],
  "取消选择": [
    "Clear selection",
    "選択を解除",
    "Désélectionner"
  ],
  "没有匹配的应用，请尝试名称、进程或清除筛选": [
    "No matches. Try a name, process, or clear the filters.",
    "該当なし。名前・プロセス名を変更するか、絞り込みを解除してください。",
    "Aucun résultat. Essayez un nom, un processus ou effacez les filtres."
  ],
  "收藏常用软件，或设置专属分流后，它们会出现在这里": [
    "Favorite an app or set its routing to show it here.",
    "お気に入りに追加するか、振り分けを設定するとここに表示されます。",
    "Ajoutez un favori ou configurez son routage pour le voir ici."
  ],
  "没有找到匹配的应用": [
    "No matching apps",
    "該当するアプリがありません",
    "Aucune application correspondante"
  ],
  "系统工具与维护程序 · {0} 个": [
    "System and maintenance tools · {0}",
    "システム・保守ツール · {0} 件",
    "Outils système et de maintenance · {0}"
  ],
  "当前视图": [
    "Showing ",
    "表示中 ",
    "Affichage : "
  ],
  "个 · 本机共": [
    " of ",
    " / 合計 ",
    " sur "
  ],
  "个": [
    " items",
    " 件",
    " éléments"
  ],
  " · 正在检查新应用…": [
    " · Checking for new apps…",
    " · 新しいアプリを確認中…",
    " · Recherche de nouvelles applications…"
  ],
  " · 最近检查 {0}": [
    " · Last checked {0}",
    " · 最終確認 {0}",
    " · Dernière analyse : {0}"
  ],
  "联网方式说明": [
    "Connection methods explained",
    "接続方法の説明",
    "Comprendre les connexions"
  ],
  "列表缓存未能保存，下次将重新扫描。": [
    "Could not save the list cache. It will be scanned again next time.",
    "一覧を保存できませんでした。次回再スキャンします。",
    "La liste n’a pas pu être enregistrée. Une nouvelle analyse aura lieu au prochain lancement."
  ],
  "应用资料已保存，请在列表中选择联网方式": [
    "App details saved. Choose its connection method in the list.",
    "アプリ情報を保存しました。一覧で接続方法を選択してください。",
    "Informations enregistrées. Choisissez la connexion dans la liste."
  ],
  "应用详情": [
    "App details",
    "アプリ詳細",
    "Détails de l’application"
  ],
  "关闭": [
    "Close",
    "閉じる",
    "Fermer"
  ],
  "编辑资料": [
    "Edit details",
    "情報を編集",
    "Modifier les informations"
  ],
  "连接已中断，以下保留最近一次读取的记录。": [
    "Connection lost. Showing the last records read.",
    "接続が切れました。最後に取得した記録を表示しています。",
    "Connexion interrompue. Affichage des derniers enregistrements lus."
  ],
  "取消收藏": [
    "Remove favorite",
    "お気に入りを解除",
    "Retirer des favoris"
  ],
  "收藏": [
    "Favorite",
    "お気に入り",
    "Favori"
  ],
  "联网状态": [
    "Connection status",
    "接続状態",
    "État de connexion"
  ],
  "已保存方式": [
    "Saved method",
    "保存済みの方法",
    "Méthode enregistrée"
  ],
  "缺少记录，待核对": [
    "Missing records; review required",
    "記録なし・確認が必要",
    "Enregistrements manquants ; à vérifier"
  ],
  "已绑定代理组": [
    "Bound proxy group",
    "関連付けたグループ",
    "Groupe associé"
  ],
  "未指定": [
    "Not specified",
    "未指定",
    "Non défini"
  ],
  "组当前选择": [
    "Group selection",
    "グループの選択先",
    "Sélection du groupe"
  ],
  "我的应用收录": [
    "Included in My apps",
    "マイアプリへの登録",
    "Présence dans Mes applications"
  ],
  "已设置专属分流": [
    "App-specific routing set",
    "専用ルール設定済み",
    "Routage spécifique configuré"
  ],
  "尚未收录；收藏后即可加入": [
    "Not included yet; add it to favorites",
    "未登録。お気に入りに追加できます",
    "Pas encore inclus ; ajoutez aux favoris"
  ],
  "实际连接": [
    "Observed connections",
    "観測した接続",
    "Connexions observées"
  ],
  "条": [
    " connections",
    " 件",
    " connexions"
  ],
  "只显示已观察到的连接；已有连接可能仍使用旧节点。": [
    "Only observed connections are shown. Existing connections may still use a previous node.",
    "観測した接続のみ表示します。既存の接続は以前のノードを使い続ける場合があります。",
    "Seules les connexions observées sont affichées. Les connexions existantes peuvent conserver l’ancien nœud."
  ],
  "符合设置": [
    "Matches settings",
    "設定と一致",
    "Conforme"
  ],
  "不符合设置": [
    "Does not match",
    "設定と不一致",
    "Non conforme"
  ],
  "（旧节点）": [
    " (previous node)",
    "（以前のノード）",
    " (ancien nœud)"
  ],
  "尚未观察到新连接": [
    "No new connections observed yet",
    "新しい接続はまだ観測されていません",
    "Aucune nouvelle connexion observée"
  ],
  "主程序与辅助进程 · {0} 个": [
    "Main and helper processes · {0}",
    "主・補助プロセス · {0} 件",
    "Processus principaux et auxiliaires · {0}"
  ],
  "应用规则按程序路径匹配；辅助进程由后端识别。": [
    "Rules match executable paths. Helper processes are identified by the backend.",
    "ルールは実行ファイルのパスで照合します。補助プロセスはバックエンドが識別します。",
    "Les règles correspondent aux chemins exécutables. Le service identifie les processus auxiliaires."
  ],
  "程序位置与来源": [
    "Location and source",
    "場所と検出元",
    "Emplacement et origine"
  ],
  "来源": [
    "Source",
    "検出元",
    "Origine"
  ],
  "本机扫描": [
    "Local scan",
    "端末のスキャン",
    "Analyse locale"
  ],
  "手动添加或管理记录": [
    "Manually added or managed record",
    "手動追加または管理記録",
    "Ajout manuel ou enregistrement géré"
  ],
  "主程序": [
    "Main executable",
    "主プログラム",
    "Exécutable principal"
  ],
  "未记录": [
    "Not recorded",
    "記録なし",
    "Non enregistré"
  ],
  "其他应用": [
    "Other apps",
    "その他",
    "Autres applications"
  ],
  "示例应用": [
    "Example app",
    "サンプルアプリ",
    "Application d’exemple"
  ],
  "手动添加": [
    "Added manually",
    "手動追加",
    "Ajout manuel"
  ],
  "编辑应用资料": [
    "Edit app details",
    "アプリ情報を編集",
    "Modifier l’application"
  ],
  "取消": [
    "Cancel",
    "キャンセル",
    "Annuler"
  ],
  "保存资料": [
    "Save details",
    "情報を保存",
    "Enregistrer"
  ],
  "添加到我的应用": [
    "Add to My apps",
    "マイアプリに追加",
    "Ajouter à Mes applications"
  ],
  "未能读取程序文件，请重试或填写路径": [
    "Could not read the executable. Retry or enter its path.",
    "プログラムを読み取れません。再試行するかパスを入力してください。",
    "Impossible de lire l’exécutable. Réessayez ou saisissez son chemin."
  ],
  "从电脑选择程序文件…": [
    "Choose an executable…",
    "プログラムファイルを選択…",
    "Choisir un exécutable…"
  ],
  "应用名称": [
    "App name",
    "アプリ名",
    "Nom de l’application"
  ],
  "请输入应用名称": [
    "Enter an app name",
    "アプリ名を入力してください",
    "Saisissez un nom"
  ],
  "应用名称最多 80 个字符": [
    "Use no more than 80 characters",
    "80 文字以内で入力してください",
    "80 caractères maximum"
  ],
  "例如：QQ 音乐": [
    "For example: QQ Music",
    "例：QQ Music",
    "Exemple : QQ Music"
  ],
  "应用分类": [
    "Category",
    "カテゴリ",
    "Catégorie"
  ],
  "已识别进程 · {0} 个": [
    "Identified processes · {0}",
    "識別済みプロセス · {0} 件",
    "Processus identifiés · {0}"
  ],
  "主进程文件名": [
    "Main process filename",
    "主プロセスのファイル名",
    "Nom du processus principal"
  ],
  "请至少添加一个进程": [
    "Add at least one process",
    "プロセスを 1 件以上追加してください",
    "Ajoutez au moins un processus"
  ],
  "请输入有效的文件名，例如 QQMusic.exe，不要填写完整路径": [
    "Enter a filename such as QQMusic.exe, not a full path.",
    "QQMusic.exe のようなファイル名を入力してください。フルパスは不要です。",
    "Saisissez un nom de fichier, comme QQMusic.exe, sans chemin complet."
  ],
  "该主程序路径已属于「{0}」，请编辑已有应用": [
    "This path already belongs to “{0}”. Edit that app instead.",
    "このパスは「{0}」に登録済みです。既存のアプリを編集してください。",
    "Ce chemin appartient déjà à « {0} ». Modifiez cette application."
  ],
  "例如：QQMusic.exe": [
    "For example: QQMusic.exe",
    "例：QQMusic.exe",
    "Exemple : QQMusic.exe"
  ],
  "主程序完整路径": [
    "Full executable path",
    "実行ファイルのフルパス",
    "Chemin complet de l’exécutable"
  ],
  "请输入本机 exe 完整路径": [
    "Enter the full path to a local exe",
    "端末の exe のフルパスを入力してください",
    "Saisissez le chemin complet d’un fichier exe local"
  ],
  "本机 exe 文件的完整路径": [
    "Full path to the local exe file",
    "端末の exe ファイルのフルパス",
    "Chemin complet du fichier exe local"
  ],
  "程序位置": [
    "Executable location",
    "プログラムの場所",
    "Emplacement du programme"
  ],
  "这里只保存资料。联网方式在应用列表中选择。": [
    "This only saves app details. Choose routing in the application list.",
    "ここでは情報のみ保存します。接続方法はアプリ一覧で選択してください。",
    "Seules les informations sont enregistrées ici. Choisissez le routage dans la liste."
  ],
  "等待应用": [
    "Queued",
    "適用待ち",
    "En attente"
  ],
  "正在应用": [
    "Applying",
    "適用中",
    "Application en cours"
  ],
  "应用失败": [
    "Apply failed",
    "適用失敗",
    "Échec de l’application"
  ],
  "已加入队列，可继续选择。同一应用以最后一次选择为准。": [
    "Queued. You can keep selecting; the latest choice for each app wins.",
    "待ち行列に追加しました。続けて選択できます。同じアプリには最後の選択を適用します。",
    "En attente. Vous pouvez continuer ; le dernier choix pour chaque application sera retenu."
  ],
  "正在应用并检查，失败会恢复上一版。可以继续选择其他应用。": [
    "Applying and checking. Failure restores the previous settings. You can select other apps.",
    "適用・確認中です。失敗時は前の設定に戻します。他のアプリも選択できます。",
    "Application et vérification en cours. En cas d’échec, les réglages précédents seront rétablis. Vous pouvez sélectionner d’autres applications."
  ],
  "查看应用详情": [
    "View app details",
    "アプリ詳細を表示",
    "Voir les détails"
  ],
  "{0}：{1}，查看说明": [
    "{0}: {1}. View explanation.",
    "{0}：{1}。説明を表示",
    "{0} : {1}. Voir l’explication."
  ],
  "待核对历史规则": [
    "Review historical rules",
    "過去のルールを確認",
    "Vérifier les anciennes règles"
  ],
  "当前分流待核对": [
    "Routing needs review",
    "振り分けの確認が必要",
    "Routage à vérifier"
  ],
  "Clash Party 仍有历史 AppRoute 规则，本机管理记录已为空。请先核对记录或在恢复网络中停用历史规则，再设置联网方式。": [
    "Clash Party still has AppRoute rules, but local management records are empty. Review the records or restore the network before changing routing.",
    "Clash Party に AppRoute のルールが残っていますが、管理記録がありません。記録を確認するか復旧してから設定してください。",
    "Des règles AppRoute subsistent dans Clash Party sans enregistrements locaux. Vérifiez les enregistrements ou restaurez le réseau avant toute modification."
  ],
  "{0} 的连接方式": [
    "Connection method for {0}",
    "{0} の接続方法",
    "Connexion de {0}"
  ],
  "选择 {0}": [
    "Select {0}",
    "{0} を選択",
    "Sélectionner {0}"
  ],
  "查看全部应用": [
    "View all apps",
    "すべてのアプリを表示",
    "Voir toutes les applications"
  ],
  "应用": [
    "Application",
    "アプリ",
    "Application"
  ],
  "查看 {0} 详情": [
    "View details for {0}",
    "{0} の詳細を表示",
    "Voir les détails de {0}"
  ],
  "状态": [
    "Status",
    "状態",
    "État"
  ],
  "联网方式": [
    "Connection",
    "接続方法",
    "Connexion"
  ],
  "点击即应用": [
    "Applied on click",
    "クリックで適用",
    "Appliquer au clic"
  ],
  "选择后自动应用，可连续操作。等待中的选项尚未生效，失败会恢复上一版。": [
    "Choices apply automatically; you can keep selecting. Queued choices are not active yet. Failure restores the previous settings.",
    "選択は自動適用され、続けて操作できます。待機中は未適用です。失敗時は前の設定に戻します。",
    "Les choix s’appliquent automatiquement. Vous pouvez continuer. Les choix en attente ne sont pas encore actifs ; un échec rétablit les réglages précédents."
  ],
  "按 Clash 规则：沿用原有规则。直接联网：不经远端节点。跟随代理组：由顶部策略选择出口。": [
    "Clash rules: keep existing rules. Direct: no remote proxy node. Follow group: use the strategy above.",
    "Clash ルール：従来のルールを使用。直接接続：遠隔ノードを経由しない。グループに従う：上部の戦略を使用。",
    "Règles Clash : conserver les règles. Direct : sans nœud distant. Suivre le groupe : utiliser la stratégie ci-dessus."
  ],
  "重新识别并应用": [
    "Identify and apply again",
    "再識別して適用",
    "Identifier et réappliquer"
  ],
  "从列表移除": [
    "Remove from list",
    "一覧から削除",
    "Retirer de la liste"
  ],
  "更多操作": [
    "More actions",
    "その他の操作",
    "Autres actions"
  ],
  "{0} 更多操作": [
    "More actions for {0}",
    "{0} のその他の操作",
    "Autres actions pour {0}"
  ],
  "{0}说明": [
    "About {0}",
    "{0}の説明",
    "À propos de {0}"
  ],
  "图片边长不能超过 4096 像素。": [
    "Image dimensions must not exceed 4096 pixels.",
    "画像の辺の長さは 4096 ピクセル以下にしてください。",
    "Les dimensions ne doivent pas dépasser 4096 pixels."
  ],
  "操作失败": [
    "Operation failed",
    "操作に失敗しました",
    "Échec de l’opération"
  ],
  "公共图标读取失败": [
    "Could not load the library icon",
    "ライブラリのアイコンを読み込めません",
    "Impossible de charger l’icône"
  ],
  "已使用所选图标": [
    "Selected icon applied",
    "選択したアイコンを適用しました",
    "Icône sélectionnée appliquée"
  ],
  "补齐或替换应用图标，保存在本机。": [
    "Complete or replace app icons, stored on this device.",
    "アプリのアイコンを補完・変更し、この端末に保存します。",
    "Complétez ou remplacez les icônes, enregistrées sur cet appareil."
  ],
  "图标来源": [
    "Icon source",
    "アイコンの取得元",
    "Origine de l’icône"
  ],
  "优先使用自定义图标，再从本机程序与公共库自动匹配。替换图标不改变联网方式，随时可以恢复自动选择。": [
    "Custom icons take priority, followed by local extraction and the library. Changing an icon does not change routing; automatic selection can be restored anytime.",
    "カスタム画像、本機からの抽出、ライブラリの順に使います。アイコン変更は接続に影響せず、いつでも自動選択に戻せます。",
    "Les icônes personnalisées sont prioritaires, puis viennent l’extraction locale et la bibliothèque. Le routage reste inchangé ; la sélection automatique peut être rétablie."
  ],
  "已重新扫描并检查本机图标": [
    "Local icons scanned and checked",
    "端末のアイコンを再確認しました",
    "Icônes locales analysées et vérifiées"
  ],
  "检查并补齐": [
    "Check icons",
    "確認して補完",
    "Vérifier les icônes"
  ],
  "本机应用": [
    "Local apps",
    "端末のアプリ",
    "Applications locales"
  ],
  "已有图标": [
    "Icons available",
    "アイコンあり",
    "Icônes disponibles"
  ],
  "待完善": [
    "Needs attention",
    "要確認",
    "À compléter"
  ],
  "公共图标": [
    "Library icons",
    "公開アイコン",
    "Icônes de la bibliothèque"
  ],
  "公共图标库": [
    "Public library",
    "公開ライブラリ",
    "Bibliothèque publique"
  ],
  "搜索图标": [
    "Search icons",
    "アイコンを検索",
    "Rechercher des icônes"
  ],
  "搜索应用名称或进程": [
    "Search app or process",
    "アプリ名・プロセス名で検索",
    "Rechercher un nom ou un processus"
  ],
  "图标来源筛选": [
    "Filter icon sources",
    "取得元で絞り込み",
    "Filtrer par origine"
  ],
  "全部来源": [
    "All sources",
    "すべての取得元",
    "Toutes les origines"
  ],
  "加载失败": [
    "Load failed",
    "読み込み失敗",
    "Échec du chargement"
  ],
  "矢量图标": [
    "Vector icon",
    "ベクターアイコン",
    "Icône vectorielle"
  ],
  "{0} 图标": [
    "Icon for {0}",
    "{0} のアイコン",
    "Icône de {0}"
  ],
  "替换 {0} 图标": [
    "Replace icon for {0}",
    "{0} のアイコンを変更",
    "Remplacer l’icône de {0}"
  ],
  "替换": [
    "Replace",
    "変更",
    "Remplacer"
  ],
  "从图标库选择": [
    "Choose from library",
    "ライブラリから選択",
    "Choisir dans la bibliothèque"
  ],
  "恢复 {0} 自动图标": [
    "Restore automatic icon for {0}",
    "{0} のアイコンを自動選択に戻す",
    "Rétablir l’icône automatique de {0}"
  ],
  "已恢复自动选择": [
    "Automatic selection restored",
    "自動選択に戻しました",
    "Sélection automatique rétablie"
  ],
  "恢复自动": [
    "Restore automatic",
    "自動に戻す",
    "Rétablir l’automatique"
  ],
  "当前列表没有待完善图标": [
    "No icons need attention in this list",
    "この一覧に未補完のアイコンはありません",
    "Aucune icône à compléter dans cette liste"
  ],
  "没有匹配的应用": [
    "No matching apps",
    "該当するアプリがありません",
    "Aucune application correspondante"
  ],
  "个结果 ·": [
    " results · ",
    " 件 · ",
    " résultats · "
  ],
  "自动提取成功不等于已人工核对外观": [
    "Extraction success does not mean visual review is complete",
    "抽出成功は外観の確認済みを意味しません",
    "L’extraction réussie ne remplace pas une vérification visuelle"
  ],
  "素材许可与商标权分别保留": [
    "Asset licenses and trademark rights remain separate",
    "素材ライセンスと商標権はそれぞれ留保されます",
    "Les licences et droits de marque restent distincts"
  ],
  "上一页": [
    "Previous",
    "前へ",
    "Précédent"
  ],
  "下一页": [
    "Next",
    "次へ",
    "Suivant"
  ],
  "选择本机图标文件": [
    "Choose a local icon file",
    "端末のアイコン画像を選択",
    "Choisir une image locale"
  ],
  "请选择不超过 2 MB 的 PNG、JPG 或 WebP 图片。": [
    "Choose a PNG, JPG, or WebP image no larger than 2 MB.",
    "2 MB 以下の PNG・JPG・WebP を選択してください。",
    "Choisissez une image PNG, JPG ou WebP de 2 Mo maximum."
  ],
  "图标已替换": [
    "Icon replaced",
    "アイコンを変更しました",
    "Icône remplacée"
  ],
  "为 {0} 选择图标": [
    "Choose an icon for {0}",
    "{0} のアイコンを選択",
    "Choisir une icône pour {0}"
  ],
  "使用此图标": [
    "Use this icon",
    "このアイコンを使用",
    "Utiliser cette icône"
  ],
  "搜索公共图标": [
    "Search the icon library",
    "公開アイコンを検索",
    "Rechercher dans la bibliothèque"
  ],
  "没有匹配的图标，请尝试其他名称": [
    "No icons found. Try another name.",
    "該当するアイコンがありません。別の名前で検索してください。",
    "Aucune icône trouvée. Essayez un autre nom."
  ],
  "已选择：{0}": [
    "Selected: {0}",
    "選択中：{0}",
    "Sélection : {0}"
  ],
  "先选择图标，再点击“使用此图标”。": [
    "Select an icon, then click Use this icon.",
    "アイコンを選んで「このアイコンを使用」をクリックしてください。",
    "Sélectionnez une icône, puis cliquez sur « Utiliser cette icône »."
  ],
  "设置已在其他操作中变化，请关闭后重新打开，核对最新策略。": [
    "Settings changed elsewhere. Close and reopen to review the latest strategy.",
    "別の操作で設定が変わりました。閉じて開き直し、最新の戦略を確認してください。",
    "Les paramètres ont changé ailleurs. Fermez puis rouvrez pour vérifier la stratégie actuelle."
  ],
  "代理策略已应用，后续新连接按此策略选择节点。": [
    "Strategy applied. New connections will use it to select a node.",
    "戦略を適用しました。以後の新しい接続はこの戦略でノードを選択します。",
    "Stratégie appliquée. Les nouvelles connexions l’utiliseront pour choisir un nœud."
  ],
  "策略应用失败，请检查恢复状态。": [
    "Strategy failed. Check recovery status.",
    "戦略の適用に失敗しました。復旧状態を確認してください。",
    "Échec de la stratégie. Vérifiez l’état de restauration."
  ],
  "代理策略": [
    "Proxy strategy",
    "プロキシ戦略",
    "Stratégie proxy"
  ],
  "应用到所有已设为走代理的应用": [
    "Applies to every app following the proxy group",
    "グループに従うすべてのアプリに適用",
    "Pour toutes les applications suivant le groupe"
  ],
  "应用策略": [
    "Apply strategy",
    "戦略を適用",
    "Appliquer la stratégie"
  ],
  "为所有“跟随代理组”的应用选择出口。": [
    "Choose the outbound strategy for all apps following the proxy group.",
    "「グループに従う」すべてのアプリの出口を選びます。",
    "Choisissez la sortie de toutes les applications suivant le groupe."
  ],
  "请先核对历史规则，当前可查看选项但不能应用策略。": [
    "Review historical rules first. You can inspect options but cannot apply a strategy yet.",
    "先に過去のルールを確認してください。選択肢は閲覧できますが、適用はできません。",
    "Vérifiez d’abord les anciennes règles. Vous pouvez consulter les options, mais pas encore les appliquer."
  ],
  "使用 Clash Party 已有组，继续跟随它的选择。": [
    "Follow the selection of an existing Clash Party group.",
    "Clash Party の既存グループの選択に従います。",
    "Suivre la sélection d’un groupe Clash Party existant."
  ],
  "按优先顺序使用可用节点，当前节点故障时使用备用。": [
    "Use available nodes in priority order; switch to a backup if the current node fails.",
    "優先順位順に使えるノードを選び、障害時は予備に切り替えます。",
    "Utiliser les nœuds disponibles par priorité et basculer vers un secours en cas d’échec."
  ],
  "根据探测延迟选择节点，差距较小时保持当前节点。": [
    "Choose by measured latency; keep the current node when the difference is small.",
    "測定遅延で選択し、差が小さい場合は現在のノードを維持します。",
    "Choisir selon la latence mesurée et conserver le nœud actuel si l’écart est faible."
  ],
  "跟随哪个代理组": [
    "Proxy group to follow",
    "従うプロキシグループ",
    "Groupe à suivre"
  ],
  "沿用的代理组": [
    "Existing proxy group",
    "既存のプロキシグループ",
    "Groupe proxy existant"
  ],
  "选择 Clash Party 已有组": [
    "Choose an existing Clash Party group",
    "Clash Party の既存グループを選択",
    "Choisir un groupe Clash Party existant"
  ],
  "不改变这个组的成员或自动策略。可以在 Clash Party 中继续手动切换。": [
    "This does not change the group members or automatic strategy. You can still switch manually in Clash Party.",
    "メンバーや自動戦略は変更しません。Clash Party での手動切り替えも引き続き可能です。",
    "Les membres et la stratégie du groupe restent inchangés. Le changement manuel dans Clash Party reste possible."
  ],
  "使用 AppRoute 独立代理组": [
    "Uses a dedicated AppRoute group",
    "AppRoute 専用グループを使用",
    "Utilise un groupe AppRoute dédié"
  ],
  "自动策略范围": [
    "Automatic strategy scope",
    "自動戦略の範囲",
    "Portée de la stratégie automatique"
  ],
  "保留 Clash Party 原有组。所有候选不可用时不会自动直连；旧连接可能继续使用原节点。这里只列出配置明确声明的远端节点；动态代理集合请沿用已有组。": [
    "Existing groups are preserved. No automatic direct fallback if all candidates fail. Old connections may keep their node. Only explicitly configured remote nodes are listed; use existing groups for dynamic providers.",
    "既存グループは維持します。全候補が使えなくても自動で直結しません。既存接続はノードを保持する場合があります。候補は明示的な遠隔ノードのみで、動的プロバイダーには既存グループを使ってください。",
    "Les groupes existants sont conservés. Aucun repli direct automatique si tous les candidats échouent. Les anciennes connexions peuvent garder leur nœud. Pour les fournisseurs dynamiques, utilisez un groupe existant."
  ],
  "已选节点 ·": [
    "Selected nodes · ",
    "選択ノード · ",
    "Nœuds sélectionnés · "
  ],
  "拖动调整优先级，也可使用上下按钮": [
    "Drag to reorder, or use the arrow buttons",
    "ドラッグまたは上下ボタンで並べ替え",
    "Glissez ou utilisez les flèches pour trier"
  ],
  "至少选择两个节点": [
    "Select at least two nodes",
    "ノードを 2 つ以上選択",
    "Sélectionnez au moins deux nœuds"
  ],
  "候选节点优先顺序": [
    "Candidate node priority",
    "候補ノードの優先順位",
    "Priorité des nœuds candidats"
  ],
  "从下方勾选候选节点": [
    "Select candidate nodes below",
    "下から候補ノードを選択",
    "Sélectionnez les nœuds ci-dessous"
  ],
  "拖动 {0} 排序": [
    "Drag {0} to reorder",
    "{0} をドラッグして並べ替え",
    "Glisser {0} pour trier"
  ],
  "已消失": [
    "Missing",
    "見つかりません",
    "Introuvable"
  ],
  "上移 {0}": [
    "Move {0} up",
    "{0} を上へ",
    "Monter {0}"
  ],
  "下移 {0}": [
    "Move {0} down",
    "{0} を下へ",
    "Descendre {0}"
  ],
  "搜索候选节点": [
    "Search candidate nodes",
    "候補ノードを検索",
    "Rechercher un nœud candidat"
  ],
  "最近探测失败": [
    "Last probe failed",
    "直近の測定に失敗",
    "Dernier test échoué"
  ],
  "暂无近期探测": [
    "No recent probe",
    "最近の測定なし",
    "Aucun test récent"
  ],
  "没有匹配的节点": [
    "No matching nodes",
    "該当ノードなし",
    "Aucun nœud correspondant"
  ],
  "没有可选节点，可沿用现有策略": [
    "No candidates; use an existing strategy",
    "候補がありません。既存の戦略を利用できます",
    "Aucun candidat ; utilisez une stratégie existante"
  ],
  "延迟仅代表该次探测，不等于下载速度。": [
    "Latency reflects one probe, not download speed.",
    "遅延はその測定時点の値で、ダウンロード速度ではありません。",
    "La latence reflète un test, pas le débit de téléchargement."
  ],
  "节点探测": [
    "Node probes",
    "ノードの測定",
    "Tests des nœuds"
  ],
  "自动策略由 Mihomo 执行，AppRoute 关闭后仍会运行。探测间隔不代表故障一定在该时间内恢复。": [
    "Mihomo runs automatic strategies even after AppRoute closes. The interval is not a guaranteed recovery time.",
    "自動戦略は Mihomo が実行し、AppRoute 終了後も動作します。間隔は復旧時間の保証ではありません。",
    "Mihomo exécute les stratégies même après la fermeture d’AppRoute. L’intervalle ne garantit pas le délai de rétablissement."
  ],
  "高级设置": [
    "Advanced settings",
    "詳細設定",
    "Paramètres avancés"
  ],
  "检查间隔": [
    "Check interval",
    "確認間隔",
    "Intervalle de vérification"
  ],
  "{0} 秒": [
    "{0} seconds",
    "{0} 秒",
    "{0} secondes"
  ],
  "探测超时": [
    "Probe timeout",
    "測定タイムアウト",
    "Délai d’expiration"
  ],
  "切换容差": [
    "Switch tolerance",
    "切り替え許容差",
    "Tolérance de bascule"
  ],
  "使用 HTTPS 204 测试地址。检查间隔不代表故障一定在此时间内恢复。": [
    "Uses an HTTPS 204 test endpoint. The interval is not a guaranteed recovery time.",
    "HTTPS 204 のテスト先を使用します。確認間隔は復旧時間を保証しません。",
    "Utilise une adresse de test HTTPS 204. L’intervalle ne garantit pas le délai de rétablissement."
  ],
  "部分候选节点已消失，请移除后重新选择。": [
    "Some candidates no longer exist. Remove them and select again.",
    "一部の候補がなくなりました。削除して選び直してください。",
    "Certains candidats n’existent plus. Retirez-les et refaites la sélection."
  ],
  "仍保留旧出口，请在代理策略中统一绑定。": [
    "The previous outbound is retained. Bind apps together in Proxy strategy.",
    "以前の出口を維持しています。プロキシ戦略で一括関連付けしてください。",
    "L’ancienne sortie est conservée. Réassociez les applications dans Stratégie proxy."
  ],
  "保留旧出口": [
    "Previous outbound",
    "以前の出口",
    "Ancienne sortie"
  ],
  "等待连接": [
    "Waiting for connection",
    "接続待ち",
    "En attente de connexion"
  ],
  "尚未选择代理组": [
    "No proxy group selected",
    "グループ未選択",
    "Aucun groupe sélectionné"
  ],
  "恢复到 AppRoute 接管前的规则？": [
    "Restore the rules from before AppRoute took over?",
    "AppRoute 管理前のルールに戻しますか？",
    "Rétablir les règles antérieures à AppRoute ?"
  ],
  "停用所有 AppRoute 专属分流和自动策略，应用重新沿用 Clash Party 原有规则。": [
    "Disable all AppRoute-specific routing and automatic strategies. Apps will use the original Clash Party rules again.",
    "AppRoute 専用ルールと自動戦略を無効にし、Clash Party の元のルールに戻します。",
    "Désactive toutes les règles et stratégies AppRoute. Les applications utiliseront à nouveau les règles originales de Clash Party."
  ],
  "保留原有订阅、代理组、系统代理和 TUN 设置。": [
    "Existing subscriptions, proxy groups, system proxy, and TUN settings are preserved.",
    "元のサブスクリプション、グループ、システムプロキシ、TUN 設定は維持します。",
    "Les abonnements, groupes, paramètres proxy système et TUN sont conservés."
  ],
  "恢复原有规则": [
    "Restore original rules",
    "元のルールに戻す",
    "Rétablir les règles d’origine"
  ],
  "代理与网络状态": [
    "Proxy and network status",
    "プロキシとネットワークの状態",
    "État du proxy et du réseau"
  ],
  "当前代理策略": [
    "Current proxy strategy",
    "現在のプロキシ戦略",
    "Stratégie proxy actuelle"
  ],
  "尚未设置代理组": [
    "Proxy group not configured",
    "グループ未設定",
    "Groupe non configuré"
  ],
  "。只影响选择“跟随代理组”的应用。": [
    ". Only affects apps set to Follow group.",
    "。「グループに従う」アプリにのみ適用します。",
    ". Concerne uniquement les applications suivant le groupe."
  ],
  "组当前选择与应用实际使用的节点分别显示。新连接跟随选择，旧连接不会强制断开。": [
    "Group selection and actual app connections are shown separately. New connections follow the selection; existing ones are not forcibly closed.",
    "グループの選択と実際の接続は別々に表示します。新しい接続は選択に従い、既存接続は強制切断しません。",
    "La sélection du groupe et les connexions réelles sont distinctes. Les nouvelles connexions suivent le choix ; les anciennes ne sont pas fermées de force."
  ],
  "当前节点：": [
    "Current node: ",
    "現在のノード：",
    "Nœud actuel : "
  ],
  "连接详情": [
    "Connection details",
    "接続詳細",
    "Détails de connexion"
  ],
  "恢复网络": [
    "Restore network",
    "ネットワークを復旧",
    "Restaurer le réseau"
  ],
  "连接中断，请检查 Clash Party": [
    "Connection lost. Check Clash Party.",
    "接続が切れました。Clash Party を確認してください。",
    "Connexion interrompue. Vérifiez Clash Party."
  ],
  "尚未连接 Clash Party": [
    "Not connected to Clash Party",
    "Clash Party に未接続",
    "Non connecté à Clash Party"
  ],
  "正在连接 Clash Party…": [
    "Connecting to Clash Party…",
    "Clash Party に接続中…",
    "Connexion à Clash Party…"
  ],
  "{0} 条历史规则仍在运行，管理记录缺失": [
    "{0} historical rules are active without management records",
    "管理記録のない過去のルールが {0} 件動作中です",
    "{0} anciennes règles actives sans enregistrements de gestion"
  ],
  "查看详情": [
    "View details",
    "詳細を見る",
    "Voir les détails"
  ],
  "Clash Party 当前不是规则模式，应用分流可能不按预期执行。": [
    "Clash Party is not in Rule mode. App routing may not work as expected.",
    "Clash Party がルールモードではありません。振り分けが意図どおり動かない可能性があります。",
    "Clash Party n’est pas en mode Règles. Le routage peut ne pas fonctionner comme prévu."
  ],
  "部分应用仍使用旧出口，请在代理策略中统一绑定。": [
    "Some apps still use old outbounds. Rebind them in Proxy strategy.",
    "以前の出口を使うアプリがあります。プロキシ戦略で再関連付けしてください。",
    "Certaines applications conservent leur ancienne sortie. Réassociez-les dans Stratégie proxy."
  ],
  "查看原因": [
    "View reason",
    "理由を見る",
    "Voir la raison"
  ],
  "已保存规则与当前运行状态不一致": [
    "Saved rules differ from the current runtime",
    "保存済みルールと動作中のルールが異なります",
    "Les règles enregistrées diffèrent des règles actives"
  ],
  "检查": [
    "Check",
    "確認",
    "Vérifier"
  ],
  "正在自动检查 · 失败将恢复上一版设置": [
    "Checking automatically · Failure restores previous settings",
    "自動確認中 · 失敗時は前の設定に戻します",
    "Vérification automatique · Retour aux réglages précédents en cas d’échec"
  ],
  "连接详情与恢复": [
    "Connection and recovery",
    "接続と復旧",
    "Connexion et restauration"
  ],
  "网络自检": [
    "Network check",
    "ネットワーク診断",
    "Diagnostic réseau"
  ],
  "连接状态来自内核控制接口；不代表所有节点都可用。": [
    "This status reflects the core control connection, not the health of every node.",
    "内核制御への接続状態であり、全ノードの正常性を示すものではありません。",
    "Cet état concerne l’interface de contrôle du moteur, pas la disponibilité de tous les nœuds."
  ],
  "内核版本": [
    "Core version",
    "内核バージョン",
    "Version du moteur"
  ],
  "未读取": [
    "Not read",
    "未取得",
    "Non lu"
  ],
  "最近探测": [
    "Last probe",
    "直近の測定",
    "Dernier test"
  ],
  "失败": [
    "Failed",
    "失敗",
    "Échec"
  ],
  "（记录已过期）": [
    " (outdated record)",
    "（古い記録）",
    " (mesure périmée)"
  ],
  "尚无近期记录，可运行网络自检": [
    "No recent record. Run a network check.",
    "最近の記録がありません。ネットワーク診断を実行できます。",
    "Aucune mesure récente. Lancez un diagnostic réseau."
  ],
  "规则与验证": [
    "Rules and verification",
    "ルールと検証",
    "Règles et vérification"
  ],
  "运行规则": [
    "Runtime rules",
    "動作中のルール",
    "Règles actives"
  ],
  "待连接后确认": [
    "Confirm after connecting",
    "接続後に確認",
    "À confirmer après connexion"
  ],
  " 条历史规则，缺少管理记录": [
    " historical rules without records",
    " 件の過去ルールに管理記録がありません",
    " anciennes règles sans enregistrements"
  ],
  "规则已加载 · ": [
    "Rules loaded · ",
    "ルール読込済み · ",
    "Règles chargées · "
  ],
  " 个应用": [
    " apps",
    " アプリ",
    " applications"
  ],
  "规则未确认加载": [
    "Rule loading not confirmed",
    "ルールの読み込み未確認",
    "Chargement des règles non confirmé"
  ],
  "无专属规则": [
    "No app-specific rules",
    "専用ルールなし",
    "Aucune règle spécifique"
  ],
  "重启后保留": [
    "Persistence after restart",
    "再起動後の保持",
    "Conservation après redémarrage"
  ],
  "记录缺失，无法确认": [
    "Missing records; cannot confirm",
    "記録がなく確認できません",
    "Enregistrements manquants ; impossible à confirmer"
  ],
  "无专属设置，无需验证": [
    "No app-specific settings to verify",
    "専用設定がないため検証不要",
    "Aucun réglage spécifique à vérifier"
  ],
  "已观察到客户端重新生成规则": [
    "Client-generated rules observed",
    "クライアントによるルール再生成を観測済み",
    "Régénération des règles par le client observée"
  ],
  "尚未验证": [
    "Not verified yet",
    "未検証",
    "Pas encore vérifié"
  ],
  "离线恢复": [
    "Offline recovery",
    "オフライン復旧",
    "Restauration hors ligne"
  ],
  "双击桌面的 AppRoute - Restore Network，无需联网即可恢复。": [
    "Double-click AppRoute - Restore Network on the desktop. No internet is required.",
    "デスクトップの AppRoute - Restore Network をダブルクリックしてください。ネット接続は不要です。",
    "Double-cliquez sur AppRoute - Restore Network sur le bureau. Aucune connexion Internet n’est nécessaire."
  ],
  "首次应用前会自动准备独立恢复工具。准备失败时不会修改规则。": [
    "The independent recovery tool is prepared before the first change. If preparation fails, no rules are modified.",
    "初回適用前に独立復旧ツールを準備します。準備失敗時はルールを変更しません。",
    "L’outil de restauration indépendant est préparé avant la première modification. En cas d’échec, aucune règle n’est modifiée."
  ],
  "上次恢复：": [
    "Last recovery: ",
    "前回の復旧：",
    "Dernière restauration : "
  ],
  "网络自检结果": [
    "Network check results",
    "ネットワーク診断結果",
    "Résultats du diagnostic"
  ],
  " 通过": [
    " passed",
    " 件成功",
    " réussis"
  ],
  "通过": [
    "Passed",
    "成功",
    "Réussi"
  ],
  "待处理": [
    "Needs action",
    "要対応",
    "À traiter"
  ],
  "点击底部“网络自检”开始检查": [
    "Click Network check below to begin",
    "下の「ネットワーク診断」で開始",
    "Cliquez sur « Diagnostic réseau » pour commencer"
  ],
  "扫描失败，请重试": [
    "Scan failed. Please retry.",
    "スキャンに失敗しました。再試行してください。",
    "Échec de l’analyse. Réessayez."
  ],
  "扫描本机应用": [
    "Scan local apps",
    "端末のアプリをスキャン",
    "Analyser les applications locales"
  ],
  "添加到草稿": [
    "Add to draft",
    "下書きに追加",
    "Ajouter au brouillon"
  ],
  "读取开始菜单、安装登记、可见进程与可读取的商店应用，同时缓存图标。未识别的软件可以手动添加。": [
    "Read Start menu entries, installed apps, visible processes and accessible Store apps, and cache their icons. You can add unidentified apps manually.",
    "スタートメニュー、インストール情報、可視プロセス、アクセス可能な Store アプリを読み取り、アイコンを保存します。未検出アプリは手動追加できます。",
    "Analyse le menu Démarrer, les installations, les processus visibles et les applications Store accessibles, puis met les icônes en cache. L’ajout manuel reste possible."
  ],
  "搜索扫描结果": [
    "Search scan results",
    "スキャン結果を検索",
    "Rechercher dans les résultats"
  ],
  "重新扫描": [
    "Scan again",
    "再スキャン",
    "Analyser à nouveau"
  ],
  "正在读取本机应用…": [
    "Reading local apps…",
    "端末のアプリを取得中…",
    "Lecture des applications locales…"
  ],
  "选择当前结果": [
    "Select current results",
    "現在の結果を選択",
    "Sélectionner les résultats actuels"
  ],
  "添加 {0}": [
    "Add {0}",
    "{0} を追加",
    "Ajouter {0}"
  ],
  "没有找到应用，可使用手动添加": [
    "No apps found. Try adding one manually.",
    "アプリが見つかりません。手動で追加できます。",
    "Aucune application trouvée. Essayez l’ajout manuel."
  ],
  "查看 AppRoute 已保存的专属设置。": [
    "Review the app-specific settings saved by AppRoute.",
    "AppRoute が保存した専用設定を確認します。",
    "Consultez les réglages spécifiques enregistrés par AppRoute."
  ],
  "导出记录": [
    "Export records",
    "記録をエクスポート",
    "Exporter les enregistrements"
  ],
  "存在历史运行规则，当前列表缺少对应管理记录": [
    "Historical rules are active without corresponding management records",
    "動作中の過去ルールに対応する管理記録がありません",
    "Des anciennes règles sont actives sans enregistrements correspondants"
  ],
  "请在应用管理的连接详情中核对。记录恢复前暂不可导出。": [
    "Review Connection details in Applications. Export is unavailable until records are recovered.",
    "アプリ管理の接続詳細で確認してください。記録が復元されるまでエクスポートできません。",
    "Vérifiez les détails de connexion dans Applications. L’export est indisponible tant que les enregistrements ne sont pas restaurés."
  ],
  "有管理记录": [
    " have management records",
    " は管理記録あり",
    " avec enregistrements"
  ],
  "已设分流": [
    " configured",
    " 設定済み",
    " configurées"
  ],
  "直接联网": [
    "Direct",
    "直接接続",
    "Direct"
  ],
  "跟随代理组": [
    "Follow group",
    "グループに従う",
    "Suivre le groupe"
  ],
  "这里只列出 AppRoute 管理的专属规则；未设置的应用继续沿用 Clash Party 原有规则。": [
    "Only AppRoute-managed rules are listed. Unconfigured apps keep the original Clash Party rules.",
    "AppRoute 管理の専用ルールのみ表示します。未設定アプリは元の Clash Party ルールを使います。",
    "Seules les règles gérées par AppRoute sont listées. Les autres applications conservent les règles originales de Clash Party."
  ],
  "导出的是设置记录，不能直接作为 Clash 配置导入，也不是实际连接已验证的证明。": [
    "The export is a settings record, not an importable Clash configuration or proof of verified connections.",
    "エクスポートは設定の記録です。Clash に直接取り込む設定でも、接続の検証証明でもありません。",
    "L’export est un relevé de paramètres, ni une configuration Clash importable ni une preuve de connexion vérifiée."
  ],
  "管理记录缺失，请先核对历史规则": [
    "Management records missing. Review historical rules first.",
    "管理記録がありません。先に過去のルールを確認してください。",
    "Enregistrements manquants. Vérifiez d’abord les anciennes règles."
  ],
  "暂无专属规则，可在应用管理中设置": [
    "No app-specific rules yet. Configure them in Applications.",
    "専用ルールはまだありません。アプリ管理で設定できます。",
    "Aucune règle spécifique. Configurez-les dans Applications."
  ],
  "个进程": [
    " processes",
    " プロセス",
    " processus"
  ],
  "预期出口": [
    "Expected outbound",
    "予定の出口",
    "Sortie prévue"
  ],
  "显示规则指向的出口，以及代理组当前选择。已有连接可能继续使用旧节点；实际连接证据请打开应用详情查看。": [
    "Shows the rule target and current group selection. Existing connections may keep old nodes; open App details for observed connections.",
    "ルールの出口と現在のグループ選択を表示します。既存接続は以前のノードを使う場合があります。観測結果はアプリ詳細で確認してください。",
    "Affiche la cible et la sélection du groupe. Les connexions existantes peuvent garder leur ancien nœud ; consultez les détails pour les connexions observées."
  ],
  "本地直连": [
    "Local direct connection",
    "ローカル直接接続",
    "Connexion locale directe"
  ],
  "详情": [
    "Details",
    "詳細",
    "Détails"
  ],
  "保持原样，让 Clash Party 的原有规则决定每条连接的出口。": [
    "Keep the existing Clash Party rules to decide each connection’s outbound.",
    "Clash Party の従来のルールで、接続ごとに出口を決めます。",
    "Laissez les règles existantes de Clash Party choisir la sortie de chaque connexion."
  ],
  "适合：不需要单独设置的应用": [
    "For apps that need no special routing",
    "個別設定が不要なアプリ向け",
    "Pour les applications sans besoin particulier"
  ],
  "识别并进入 Clash 的新连接使用本地网络，不经远端代理节点。": [
    "Identified new connections entering Clash use the local network without a remote proxy node.",
    "識別され Clash に入った新しい接続は、遠隔プロキシを経由せず直接接続します。",
    "Les nouvelles connexions identifiées et prises en charge par Clash utilisent le réseau local sans nœud proxy distant."
  ],
  "例如：QQ 音乐、国内网盘": [
    "For example: QQ Music or local cloud storage",
    "例：QQ Music、国内向けクラウドストレージ",
    "Exemples : QQ Music ou stockage cloud local"
  ],
  "新连接交给已绑定的代理组，自动跟随组内选择。": [
    "New connections go to the bound group and follow its selection.",
    "新しい接続を関連付けたグループに送り、その選択に従います。",
    "Les nouvelles connexions sont envoyées au groupe associé et suivent sa sélection."
  ],
  "节点选择方式在“代理策略”中设置": [
    "Choose node selection behavior in Proxy strategy",
    "ノードの選び方は「プロキシ戦略」で設定",
    "Définissez la sélection des nœuds dans Stratégie proxy"
  ],
  "“我的应用”为什么有这些软件？": [
    "Why are these apps in My apps?",
    "なぜマイアプリに表示されるのですか？",
    "Pourquoi ces applications figurent-elles dans Mes applications ?"
  ],
  "你收藏的应用，以及已设置“直接联网”或“跟随代理组”的应用，会显示在这里。它不是使用频率排行。取消收藏且改回“按 Clash 规则”后，该应用只留在全部应用中。": [
    "Favorites and apps set to Direct or Follow group appear here. This is not a usage ranking. Remove the favorite and choose Clash rules to leave it only in All apps.",
    "お気に入りと「直接接続」「グループに従う」のアプリを表示します。使用頻度順ではありません。お気に入りを解除して Clash ルールに戻すと「すべて」にだけ残ります。",
    "Les favoris et les applications en Direct ou suivant un groupe apparaissent ici. Ce n’est pas un classement d’utilisation. Retirez le favori et choisissez Règles Clash pour ne le garder que dans Toutes."
  ],
  "怎么查找新装的软件？": [
    "How do I find newly installed apps?",
    "新しく入れたアプリを見つけるには？",
    "Comment trouver une nouvelle application ?"
  ],
  "搜索框始终查找全部应用，支持应用名称、进程名和路径，不区分大小写与空格。新安装的应用会自动发现；还没出现时点击“扫描应用”，便携软件可通过“添加应用”选择程序文件。分类、联网方式与收藏筛选仍会生效，可点击“清除筛选”。": [
    "Search covers all apps by name, process or path, ignoring case and spaces. New installations are discovered automatically; use Scan apps if needed. Add portable apps by choosing their executable. Category, connection and favorite filters still apply; clear them if necessary.",
    "検索は全アプリの名前・プロセス・パスを対象にし、大文字小文字と空白を区別しません。新規アプリは自動検出され、必要ならスキャンできます。ポータブル版はファイルを選んで追加できます。カテゴリ等の絞り込みは引き続き有効です。",
    "Recherchez par nom, processus ou chemin, sans distinction de casse ni d’espaces. Les nouvelles installations sont détectées automatiquement ; utilisez l’analyse si nécessaire. Ajoutez les logiciels portables via leur exécutable. Les autres filtres restent actifs."
  ],
  "蓝色、绿色和黄色状态有什么区别？": [
    "What do blue, green and yellow statuses mean?",
    "青・緑・黄の状態は何を意味しますか？",
    "Que signifient les états bleu, vert et jaune ?"
  ],
  "规则已加载": [
    "Rules loaded",
    "ルール読込済み",
    "Règles chargées"
  ],
  "设置已写入内核，等待观察新连接。": [
    "Settings are loaded in the core; waiting to observe new connections.",
    "内核に設定が読み込まれ、新しい接続の観測を待っています。",
    "Les réglages sont chargés dans le moteur ; en attente de nouvelles connexions."
  ],
  "已验证新连接": [
    "New connections verified",
    "新規接続を検証済み",
    "Nouvelles connexions vérifiées"
  ],
  "已经观察到符合设置的连接，不代表所有进程与所有流量均已验证。": [
    "Matching connections were observed. This does not verify every process or all traffic.",
    "設定に一致する接続を観測しました。全プロセス・全通信の検証を意味しません。",
    "Des connexions conformes ont été observées. Cela ne valide pas tous les processus ni tout le trafic."
  ],
  "需要检查": [
    "Needs checking",
    "要確認",
    "À vérifier"
  ],
  "如节点不可用、辅助进程待补充等。": [
    "For example, unavailable nodes or helper processes awaiting rules.",
    "ノードが利用不可、補助プロセスのルールが未追加、などです。",
    "Par exemple, un nœud indisponible ou des processus auxiliaires en attente de règles."
  ],
  "异常": [
    "Error",
    "異常",
    "Erreur"
  ],
  "规则不一致或应用失败。点击状态查看原因。": [
    "Rules differ or an operation failed. Click the status for details.",
    "ルールの不一致または適用失敗です。状態をクリックして理由を確認してください。",
    "Règles incohérentes ou échec d’application. Cliquez sur l’état pour connaître la raison."
  ],
  "代理策略怎么选？切换后多久生效？": [
    "Which strategy should I choose, and when does it apply?",
    "戦略の違いと反映のタイミングは？",
    "Quelle stratégie choisir et quand prend-elle effet ?"
  ],
  "沿用现有策略：继续跟随 Clash Party 的已有组。故障备用：按你排列的优先顺序使用可用节点。延迟优先：由 Mihomo 根据探测延迟选择候选节点。": [
    "Existing strategy follows a Clash Party group. Failover uses available nodes in your priority order. Lowest latency lets Mihomo choose among candidates using probe results.",
    "既存の戦略は Clash Party のグループに従います。障害時の予備は優先順位順に利用可能なノードを使います。低遅延優先は測定結果をもとに Mihomo が選びます。",
    "La stratégie existante suit un groupe Clash Party. Le secours utilise les nœuds par priorité. La latence minimale laisse Mihomo choisir selon les mesures."
  ],
  "后两种创建 AppRoute 专用组，不改原有组。所有候选不可用时不会自动直连。延迟不等于下载速度；已有连接可能保留原节点，后续新连接才跟随新选择。": [
    "The last two create a dedicated AppRoute group without changing existing groups. They do not fall back to direct when all candidates fail. Latency is not download speed; existing connections may keep their old node. New choices affect new connections.",
    "後の 2 種類は専用グループを作り、既存グループを変えません。全候補が使えなくても直接接続には戻しません。遅延は速度ではなく、既存接続は以前のノードを保持する場合があります。新しい選択は新規接続に反映されます。",
    "Les deux dernières créent un groupe dédié sans modifier les groupes existants, sans repli direct si tous les candidats échouent. La latence n’est pas le débit. Les changements concernent les nouvelles connexions ; les anciennes peuvent garder leur nœud."
  ],
  "与 Clash Party 的规则模式有什么关系？": [
    "How does this relate to Clash Party’s Rule mode?",
    "Clash Party のルールモードとの関係は？",
    "Quel rapport avec le mode Règles de Clash Party ?"
  ],
  "Clash Party 继续保持规则模式。AppRoute 只为指定应用增加优先规则，不会把整台电脑改成全局代理。": [
    "Clash Party stays in Rule mode. AppRoute adds priority rules only for selected apps, not a global proxy for the entire device.",
    "Clash Party はルールモードを維持します。指定アプリに優先ルールを加えるだけで、端末全体をグローバルプロキシにしません。",
    "Clash Party reste en mode Règles. AppRoute ajoute des règles prioritaires aux applications choisies, sans basculer tout l’appareil en proxy global."
  ],
  "未进入 Clash 或未识别的进程无法保证符合设置；代理组若选择 DIRECT / REJECT，会按真实选择直连或拒绝。": [
    "Traffic outside Clash or from unidentified processes is not guaranteed to follow these settings. Groups choosing DIRECT or REJECT will connect directly or reject accordingly.",
    "Clash を通らない通信や未識別プロセスへの適用は保証できません。グループが DIRECT／REJECT を選ぶと、直接接続／拒否になります。",
    "Le trafic hors Clash ou non identifié n’est pas garanti. Un groupe sélectionnant DIRECT ou REJECT connecte directement ou refuse la connexion."
  ],
  "如果断网，怎么恢复？": [
    "How do I recover if the network stops working?",
    "ネット接続が失われた場合の復旧方法は？",
    "Comment restaurer le réseau en cas de panne ?"
  ],
  "页面可用时点击“恢复网络”，停用 AppRoute 专属规则，保留原有订阅、代理组及系统网络设置。": [
    "Click Restore network to disable AppRoute rules while keeping your original subscriptions, groups and system network settings.",
    "「ネットワークを復旧」で AppRoute のルールを無効にします。元のサブスクリプション・グループ・システム設定は維持します。",
    "Cliquez sur Restaurer le réseau pour désactiver les règles AppRoute tout en conservant les abonnements, groupes et paramètres système."
  ],
  "页面打不开时，双击桌面的 AppRoute - Restore Network，无需网络或 ChatGPT。应用失败会自动回退，意外中断由独立守护兜底。": [
    "If the app cannot open, double-click AppRoute - Restore Network on the desktop. It needs no internet or ChatGPT. Failed changes roll back automatically; an independent watchdog protects interrupted changes.",
    "アプリを開けない場合はデスクトップの AppRoute - Restore Network を起動します。ネットや ChatGPT は不要です。適用失敗時は自動で戻し、中断時は独立監視プロセスが保護します。",
    "Si l’application ne s’ouvre plus, lancez AppRoute - Restore Network depuis le bureau, sans Internet ni ChatGPT. Les échecs déclenchent un retour automatique ; un processus indépendant protège les modifications interrompues."
  ],
  "当前仍为预览版；客户端重启、订阅切换的持久化验收状态见“连接详情”。": [
    "This is still a preview. See Connection details for persistence verification after client restarts or subscription changes.",
    "プレビュー版です。再起動・サブスクリプション変更後の保持の検証状況は接続詳細で確認してください。",
    "Ceci reste une version d’aperçu. Consultez les détails pour la vérification après redémarrage ou changement d’abonnement."
  ],
  "选应用、选联网方式，再看状态。": [
    "Choose an app, choose a connection, then check its status.",
    "アプリと接続方法を選び、状態を確認します。",
    "Choisissez une application, sa connexion, puis vérifiez son état."
  ],
  "找到或收藏应用": [
    "Find or favorite an app",
    "アプリを探す・お気に入りに追加",
    "Trouvez une application ou ajoutez un favori"
  ],
  "点击联网方式": [
    "Choose a connection method",
    "接続方法を選択",
    "Choisissez une connexion"
  ],
  "查看加载与连接状态": [
    "Check rules and connections",
    "ルールと接続を確認",
    "Vérifiez les règles et connexions"
  ],
  "常见问题": [
    "Frequently asked questions",
    "よくある質問",
    "Questions fréquentes"
  ],
  "音乐娱乐": [
    "Music & entertainment",
    "音楽・エンタメ",
    "Musique et divertissement"
  ],
  "社交通讯": [
    "Communication",
    "コミュニケーション",
    "Communication"
  ],
  "浏览器": [
    "Browsers",
    "ブラウザー",
    "Navigateurs"
  ],
  "开发工具": [
    "Developer tools",
    "開発ツール",
    "Outils de développement"
  ],
  "游戏平台": [
    "Gaming",
    "ゲーム",
    "Jeux"
  ],
  "无法建立图标管理会话，请刷新页面。": [
    "Could not create the icon session. Refresh the page.",
    "アイコン管理セッションを作成できません。再読み込みしてください。",
    "Impossible de créer la session des icônes. Rechargez la page."
  ],
  "图标操作失败": [
    "Icon operation failed",
    "アイコン操作に失敗",
    "Échec de l’opération sur l’icône"
  ],
  "图标读取失败": [
    "Could not read icons",
    "アイコンを読み取れません",
    "Impossible de lire les icônes"
  ],
  "图标登记失败": [
    "Could not register icons",
    "アイコンを登録できません",
    "Impossible d’enregistrer les icônes"
  ],
  "本机应用资料无法读取，已保留原文件；本次收藏暂时不能保存。": [
    "Could not read local app records. The original file is preserved; favorites cannot be saved for now.",
    "端末のアプリ情報を読み取れません。元のファイルは保持しています。今はお気に入りを保存できません。",
    "Impossible de lire les données locales. Le fichier original est conservé ; les favoris ne peuvent pas être enregistrés pour le moment."
  ],
  "读取本机应用失败": [
    "Could not read local apps",
    "端末のアプリを読み取れません",
    "Impossible de lire les applications locales"
  ],
  "读取本机应用失败，已保留缓存列表": [
    "Could not read local apps. The cached list is preserved.",
    "端末のアプリを読み取れません。キャッシュ済み一覧を保持しています。",
    "Lecture impossible. La liste en cache est conservée."
  ],
  "暂时无法读取运行中的应用，请稍后重试。": [
    "Running apps are temporarily unavailable. Try again later.",
    "実行中のアプリを取得できません。後でもう一度お試しください。",
    "La liste des applications en cours est indisponible. Réessayez plus tard."
  ],
  "连接失败": [
    "Connection failed",
    "接続失敗",
    "Échec de connexion"
  ],
  "尚未连接或上一轮操作未确认，请检查恢复状态后重试。": [
    "Not connected or the previous operation is unconfirmed. Check recovery status and retry.",
    "未接続または前の操作が未確定です。復旧状態を確認して再試行してください。",
    "Non connecté ou opération précédente non confirmée. Vérifiez la restauration puis réessayez."
  ],
  "请等待当前应用操作结束。": [
    "Wait for the current operation to finish.",
    "現在の処理が終わるまでお待ちください。",
    "Attendez la fin de l’opération en cours."
  ],
  "尚未连接或上一轮操作未确认，请检查恢复状态。": [
    "Not connected or the previous operation is unconfirmed. Check recovery status.",
    "未接続または前の操作が未確定です。復旧状態を確認してください。",
    "Non connecté ou opération précédente non confirmée. Vérifiez la restauration."
  ],
  "设置已经变化，请关闭后重新打开代理策略。": [
    "Settings have changed. Close and reopen Proxy strategy.",
    "設定が変わりました。プロキシ戦略を開き直してください。",
    "Les paramètres ont changé. Fermez puis rouvrez Stratégie proxy."
  ],
  "已管理应用": [
    "Managed apps",
    "管理中のアプリ",
    "Applications gérées"
  ],
  "办公效率": [
    "Productivity",
    "仕事効率化",
    "Productivité"
  ],
  "按 Clash 规则": [
    "Clash rules",
    "Clash ルール",
    "Règles Clash"
  ],
  "继续由 Clash Party 的原有规则决定出口。": [
    "Let the original Clash Party rules choose the outbound.",
    "Clash Party の元のルールに出口を任せます。",
    "Laissez les règles originales de Clash Party choisir la sortie."
  ],
  "进入 Clash 的新连接不经远端代理节点。": [
    "New connections entering Clash bypass remote proxy nodes.",
    "Clash に入る新しい接続は遠隔プロキシを経由しません。",
    "Les nouvelles connexions dans Clash évitent les nœuds proxy distants."
  ],
  "新连接跟随顶部代理策略，已有连接保持原状。": [
    "New connections follow the strategy above. Existing connections are unchanged.",
    "新規接続は上部の戦略に従い、既存接続は維持します。",
    "Les nouvelles connexions suivent la stratégie ci-dessus. Les anciennes restent inchangées."
  ],
  "沿用 Clash Party 当前配置与订阅规则，每条连接按域名、IP 等条件决定直连或使用哪个代理。AppRoute 不为该应用增加专属规则。": [
    "Clash Party uses its existing configuration and subscription rules to route each connection by domain, IP and other conditions. AppRoute adds no app-specific rule.",
    "Clash Party の設定とサブスクリプションのルールが、ドメインや IP などで接続ごとの出口を決めます。AppRoute の専用ルールは追加しません。",
    "Clash Party utilise sa configuration et ses abonnements pour choisir la sortie selon le domaine, l’IP et les autres critères. AppRoute n’ajoute aucune règle spécifique."
  ],
  "该应用被识别并进入 Clash 的新连接优先使用 DIRECT，不经过远端代理节点；仍可能经过本机 Clash 内核，不会关闭其他 VPN 或修改系统网络。": [
    "Identified new connections entering Clash use DIRECT without a remote proxy node. They may still pass through the local core. Other VPNs and system network settings are unchanged.",
    "識別され Clash に入った新規接続は DIRECT を使い、遠隔ノードを経由しません。ローカル内核は経由する場合があります。他の VPN やシステム設定は変えません。",
    "Les nouvelles connexions identifiées dans Clash utilisent DIRECT, sans nœud distant. Elles peuvent passer par le moteur local. Les autres VPN et paramètres système restent inchangés."
  ],
  "该应用被识别并进入 Clash 的新连接交给已保存的代理策略：沿用已有组，或由 Mihomo 执行故障备用、延迟优先。沿用的组选择 DIRECT 时也会直连。已有连接可能继续使用原节点。": [
    "Identified new connections entering Clash use the saved strategy: an existing group, failover or lowest latency managed by Mihomo. A group selecting DIRECT connects directly. Existing connections may keep their previous node.",
    "識別され Clash に入った新規接続は保存済み戦略に従います。既存グループ、または Mihomo の障害時予備・低遅延優先です。DIRECT を選ぶグループは直接接続になり、既存接続は以前のノードを維持する場合があります。",
    "Les nouvelles connexions identifiées suivent la stratégie enregistrée : groupe existant, secours ou latence minimale gérés par Mihomo. DIRECT reste une connexion directe. Les connexions existantes peuvent garder leur ancien nœud."
  ],
  "尚未确认": [
    "Not confirmed",
    "未確認",
    "Non confirmé"
  ],
  "等待连接 Clash Party，未修改联网方式。": [
    "Waiting for Clash Party. Routing has not been changed.",
    "Clash Party への接続待ちです。接続方法は変更していません。",
    "En attente de Clash Party. Le routage n’a pas été modifié."
  ],
  "状态待核对": [
    "Review required",
    "状態の確認が必要",
    "Vérification nécessaire"
  ],
  "内核存在历史 AppRoute 规则，但缺少管理记录，无法确认该应用的当前分流。请查看连接详情。": [
    "The core has historical AppRoute rules without management records. This app’s routing cannot be confirmed. See Connection details.",
    "管理記録のない AppRoute ルールが内核に存在します。現在の振り分けは確認できません。接続詳細をご覧ください。",
    "Le moteur contient d’anciennes règles AppRoute sans enregistrements. Le routage ne peut pas être confirmé. Consultez les détails de connexion."
  ],
  "沿用原有规则": [
    "Using existing rules",
    "元のルールを使用",
    "Règles existantes"
  ],
  "没有 AppRoute 专属规则。": [
    "No AppRoute-specific rules.",
    "AppRoute 専用ルールはありません。",
    "Aucune règle propre à AppRoute."
  ],
  "规则异常": [
    "Rule mismatch",
    "ルール異常",
    "Règles incohérentes"
  ],
  "运行规则与保存的设置不一致，请检查或恢复。": [
    "Runtime rules differ from saved settings. Check or restore.",
    "動作中のルールと保存設定が異なります。確認または復旧してください。",
    "Les règles actives diffèrent des paramètres enregistrés. Vérifiez ou restaurez."
  ],
  "自动检查中": [
    "Checking automatically",
    "自動確認中",
    "Vérification automatique"
  ],
  "独立恢复守护已启动，检查失败会自动恢复。": [
    "The independent recovery watchdog is active. Failed checks trigger automatic rollback.",
    "独立復旧監視が動作中です。確認に失敗すると自動で戻します。",
    "La surveillance de restauration indépendante est active. Un échec déclenche un retour automatique."
  ],
  "发现新的辅助进程": [
    "New helper processes found",
    "新しい補助プロセスを検出",
    "Nouveaux processus auxiliaires"
  ],
  "正在核对进程归属并补充规则；未识别的流量暂时沿用原有规则。": [
    "Checking process ownership and adding rules. Unidentified traffic keeps existing rules for now.",
    "プロセスの帰属を確認しルールを追加中です。未識別の通信は当面元のルールに従います。",
    "Vérification des processus et ajout des règles. Le trafic non identifié conserve provisoirement les règles existantes."
  ],
  "代理组当前直连": [
    "Group currently direct",
    "グループは現在直接接続",
    "Groupe en connexion directe"
  ],
  "跟随组当前选择了 DIRECT，并未经过远端代理节点。": [
    "The group currently selects DIRECT, with no remote proxy node.",
    "グループは現在 DIRECT を選択し、遠隔プロキシを経由していません。",
    "Le groupe sélectionne DIRECT, sans nœud proxy distant."
  ],
  "代理组待检查": [
    "Check proxy group",
    "グループ要確認",
    "Groupe à vérifier"
  ],
  "当前出口不可用或尚未确认，请检查 Clash Party 的组内选择或网络自检。": [
    "The outbound is unavailable or unconfirmed. Check the Clash Party group or run diagnostics.",
    "出口が使えないか未確認です。Clash Party の選択先かネットワーク診断を確認してください。",
    "La sortie est indisponible ou non confirmée. Vérifiez le groupe Clash Party ou lancez un diagnostic."
  ],
  "连接不符合设置": [
    "Connection mismatch",
    "接続が設定と不一致",
    "Connexion non conforme"
  ],
  "已观察到不符合当前规则的新连接，请检查或恢复。": [
    "A new connection did not match the current rules. Check or restore.",
    "現在のルールに一致しない新しい接続を観測しました。確認または復旧してください。",
    "Une nouvelle connexion ne correspond pas aux règles. Vérifiez ou restaurez."
  ],
  "等待新节点连接": [
    "Waiting for new-node connections",
    "新ノードでの接続待ち",
    "En attente du nouveau nœud"
  ],
  "当前观察到的连接仍用其他节点；已有连接不会强制断开，新建连接交给组当前选择。": [
    "Observed connections still use another node. Existing connections are not forcibly closed; new ones follow the current group selection.",
    "観測中の接続は別のノードを使用しています。強制切断はせず、新規接続が現在のグループ選択に従います。",
    "Les connexions observées utilisent encore un autre nœud. Elles ne sont pas fermées de force ; les nouvelles suivent la sélection actuelle."
  ],
  "已验证 {0} 的 {1} 条新连接；其余进程仍待观测。": [
    "Verified {1} new connections from {0}; other processes still await observation.",
    "{0} の新規接続 {1} 件を検証しました。他のプロセスは観測待ちです。",
    "{1} nouvelles connexions de {0} vérifiées ; les autres processus restent à observer."
  ],
  "规则已写入并在内核加载。等待应用建立新连接后再验证实际出口；现有连接不会自动切换。": [
    "Rules are written and loaded in the core. Wait for new app connections to verify the outbound; existing connections do not switch automatically.",
    "内核へのルールの書き込みと読み込みが完了しました。新規接続で出口を検証します。既存接続は自動切り替えされません。",
    "Règles écrites et chargées. Attendez de nouvelles connexions pour vérifier la sortie ; les anciennes ne basculent pas automatiquement."
  ],
  "一次最多管理 100 个应用。": [
    "Manage at most 100 apps at a time.",
    "一度に管理できるのは 100 アプリまでです。",
    "Gérez au maximum 100 applications à la fois."
  ],
  "请先扫描或手动添加真实应用；示例应用不能直接应用到网络。": [
    "Scan or add real apps first. Example apps cannot change network routing.",
    "実在するアプリをスキャンまたは追加してください。サンプルはネットワークに適用できません。",
    "Analysez ou ajoutez des applications réelles. Les exemples ne peuvent pas modifier le routage."
  ],
  "进程名无效。": [
    "Invalid process name.",
    "プロセス名が無効です。",
    "Nom de processus invalide."
  ],
  "为保留修复通道，AppRoute 不改写自身、ChatGPT/Codex、代理内核和恢复工具的分流。": [
    "To preserve recovery access, AppRoute does not reroute itself, ChatGPT/Codex, proxy cores or recovery tools.",
    "修復経路を保つため、AppRoute 自身・ChatGPT/Codex・プロキシ内核・復旧ツールの振り分けは変更しません。",
    "Pour préserver l’accès à la réparation, AppRoute ne modifie pas son propre routage, celui de ChatGPT/Codex, des moteurs proxy ni des outils de restauration."
  ],
  "同一进程不能同时属于多个应用。": [
    "A process cannot belong to multiple apps.",
    "同じプロセスを複数のアプリに登録できません。",
    "Un processus ne peut pas appartenir à plusieurs applications."
  ],
  "进程路径无效。": [
    "Invalid process path.",
    "プロセスのパスが無効です。",
    "Chemin de processus invalide."
  ],
  "进程路径无效或属于受保护程序。": [
    "Invalid path or protected executable.",
    "無効なパス、または保護対象のプログラムです。",
    "Chemin invalide ou exécutable protégé."
  ],
  "请选择有效的代理出口。": [
    "Choose a valid proxy outbound.",
    "有効なプロキシ出口を選択してください。",
    "Choisissez une sortie proxy valide."
  ],
  "这些进程已在其他已生效应用中，请先恢复对应应用。": [
    "These processes already belong to other configured apps. Restore those apps first.",
    "他の設定済みアプリに所属するプロセスです。先に対応アプリの設定を戻してください。",
    "Ces processus appartiennent à d’autres applications configurées. Restaurez-les d’abord."
  ],
  "AppRoute 规则标记与配置不一致，已停止覆盖。请使用离线恢复工具查看诊断。": [
    "AppRoute rule markers do not match the configuration. Overwrite stopped. Use offline recovery diagnostics.",
    "ルールの所有マークと設定が一致しません。上書きを停止しました。オフライン復旧で診断してください。",
    "Les marqueurs AppRoute ne correspondent pas à la configuration. Écriture arrêtée. Utilisez le diagnostic de restauration hors ligne."
  ],
  "无法确认主程序路径，请重新扫描或填写完整 exe 路径。": [
    "Cannot confirm the executable path. Scan again or enter the full exe path.",
    "主プログラムのパスを確認できません。再スキャンか exe のフルパスを入力してください。",
    "Chemin de l’exécutable non confirmé. Relancez l’analyse ou saisissez le chemin complet."
  ],
  "发现目录外的辅助进程，未自动接管共享程序。": [
    "Helper processes outside the app directory were found. Shared programs were not automatically included.",
    "アプリのディレクトリ外に補助プロセスを検出しました。共有プログラムは自動で含めません。",
    "Des processus auxiliaires externes au dossier ont été trouvés. Les programmes partagés ne sont pas inclus automatiquement."
  ],
  "辅助进程数量异常，未修改规则。": [
    "Unexpected number of helper processes. Rules unchanged.",
    "補助プロセス数が異常です。ルールは変更していません。",
    "Nombre inattendu de processus auxiliaires. Règles inchangées."
  ],
  "按父子关系识别运行中的辅助进程；页面开启时检测进入 Clash 的新辅助进程，失败后可手动重新识别。": [
    "Running helpers are identified by parent-child relationships. New helpers entering Clash are monitored while the page is open; identification can be retried manually.",
    "親子関係で実行中の補助プロセスを識別します。画面表示中は Clash に入る新しい補助プロセスを監視し、失敗時は手動で再識別できます。",
    "Les auxiliaires sont identifiés par leurs relations parent-enfant. Les nouveaux processus entrant dans Clash sont surveillés pendant l’ouverture de la page ; une nouvelle identification manuelle reste possible."
  ],
  "未连接，当前节点未知": [
    "Disconnected; current node unknown",
    "未接続・現在のノード不明",
    "Déconnecté ; nœud actuel inconnu"
  ],
  "代理组或成员已消失，请重新绑定": [
    "Group or member missing. Bind a group again.",
    "グループまたはメンバーがありません。再関連付けしてください。",
    "Groupe ou membre introuvable. Réassociez un groupe."
  ],
  "按连接分配，实际节点见连接记录": [
    "Selected per connection; see connection records",
    "接続ごとに選択。接続記録を確認してください",
    "Sélection par connexion ; consultez les enregistrements"
  ],
  "无法确认当前节点": [
    "Current node cannot be confirmed",
    "現在のノードを確認できません",
    "Nœud actuel non confirmé"
  ],
  "{0} · 当前直连": [
    "{0} · Direct now",
    "{0} · 現在は直接接続",
    "{0} · Direct actuellement"
  ],
  "{0} · 当前拒绝连接": [
    "{0} · Rejecting connections",
    "{0} · 現在は接続拒否",
    "{0} · Connexions refusées"
  ],
  " · 最近探测失败": [
    " · Last probe failed",
    " · 直近の測定失敗",
    " · Dernier test échoué"
  ],
  "AppRoute · 自动代理": [
    "AppRoute · Automatic proxy",
    "AppRoute · 自動プロキシ",
    "AppRoute · Proxy automatique"
  ],
  "请选择有效的代理策略。": [
    "Choose a valid proxy strategy.",
    "有効なプロキシ戦略を選択してください。",
    "Choisissez une stratégie proxy valide."
  ],
  "请选择 Clash Party 已有的代理组。": [
    "Choose an existing Clash Party group.",
    "Clash Party の既存グループを選択してください。",
    "Choisissez un groupe Clash Party existant."
  ],
  "请选择 2 至 32 个不同的候选节点。": [
    "Choose 2 to 32 distinct candidate nodes.",
    "異なる候補ノードを 2～32 個選択してください。",
    "Choisissez de 2 à 32 nœuds distincts."
  ],
  "健康检查参数无效，请重新选择。": [
    "Invalid health-check settings. Select them again.",
    "ヘルスチェック設定が無効です。選び直してください。",
    "Paramètres de vérification invalides. Sélectionnez-les à nouveau."
  ],
  "代理组配置格式无效。": [
    "Invalid proxy group configuration format.",
    "グループ設定の形式が無効です。",
    "Format de configuration du groupe invalide."
  ],
  "代理策略所有权标记冲突，已保留配置，请先检查外部修改。": [
    "Strategy ownership conflict. Configuration preserved; review external changes.",
    "戦略の所有マークが競合しています。設定を保持しました。外部変更を確認してください。",
    "Conflit de propriété de la stratégie. Configuration conservée ; vérifiez les modifications externes."
  ],
  "原有配置正在引用 AppRoute 专用组，已停止替换或删除，请先解除该引用。": [
    "Existing configuration references the AppRoute group. Replacement or removal stopped. Remove that reference first.",
    "既存設定が AppRoute グループを参照しているため、置換・削除を停止しました。先に参照を解除してください。",
    "La configuration existante référence le groupe AppRoute. Remplacement ou suppression arrêtés. Retirez d’abord cette référence."
  ],
  "代理策略名称已被其他配置占用，未覆盖原有配置。": [
    "The strategy name is already used elsewhere. Existing configuration preserved.",
    "戦略名が別の設定で使われています。既存設定は保持しました。",
    "Le nom de stratégie est déjà utilisé. Configuration existante conservée."
  ],
  "上一项状态尚未确认，已停止后续操作；请检查恢复状态后重新选择。": [
    "The previous operation is unconfirmed. Further changes stopped; check recovery status before selecting again.",
    "前の操作が未確定のため、後続操作を停止しました。復旧状態を確認して選び直してください。",
    "L’opération précédente n’est pas confirmée. Les changements suivants sont arrêtés ; vérifiez la restauration avant de recommencer."
  ],
  "请求中断，请检查恢复状态后重新选择。": [
    "Request interrupted. Check recovery status before selecting again.",
    "リクエストが中断しました。復旧状態を確認して再選択してください。",
    "Requête interrompue. Vérifiez la restauration avant de recommencer."
  ],
  "本机提取": [
    "Local extraction",
    "端末から抽出",
    "Extraction locale"
  ],
  "用户替换": [
    "Custom image",
    "ユーザー画像",
    "Image personnalisée"
  ],
  "默认图标": [
    "Default icon",
    "既定アイコン",
    "Icône par défaut"
  ],
  "沿用现有策略": [
    "Use existing strategy",
    "既存の戦略を使用",
    "Stratégie existante"
  ],
  "故障备用": [
    "Failover",
    "障害時の予備",
    "Secours"
  ],
  "延迟优先": [
    "Lowest latency",
    "低遅延優先",
    "Latence minimale"
  ],
  "配置格式无效，已停止修改。": [
    "Invalid configuration format. Changes stopped.",
    "設定形式が無効です。変更を停止しました。",
    "Format de configuration invalide. Modifications arrêtées."
  ],
  "配置不是对象。": [
    "Configuration must be an object.",
    "設定がオブジェクト形式ではありません。",
    "La configuration doit être un objet."
  ],
  "目前接入支持 Clash Party 标准模式。请勿在应用过程中切换模式。": [
    "Only Clash Party standard mode is supported. Do not switch modes during an operation.",
    "Clash Party の標準モードに対応しています。適用中にモードを切り替えないでください。",
    "Seul le mode standard de Clash Party est pris en charge. Ne changez pas de mode pendant l’opération."
  ],
  "当前接入仅验证了 Mihomo 稳定内核，请先使用稳定内核。": [
    "Only the stable Mihomo core has been verified. Use the stable core first.",
    "Mihomo の安定版内核のみ検証済みです。安定版を使用してください。",
    "Seul le moteur Mihomo stable a été vérifié. Utilisez cette version."
  ],
  "当前订阅标识无效。": [
    "Invalid subscription identifier.",
    "サブスクリプション識別子が無効です。",
    "Identifiant d’abonnement invalide."
  ],
  "AppRoute 覆写文件名已被占用，已停止覆盖。": [
    "The AppRoute override filename is already in use. Overwrite stopped.",
    "AppRoute の上書きファイル名が使用済みです。上書きを停止しました。",
    "Le nom du fichier de surcharge AppRoute est déjà utilisé. Écriture arrêtée."
  ],
  "覆写登记格式错误。": [
    "Invalid override registration format.",
    "上書き登録の形式が無効です。",
    "Format d’enregistrement des surcharges invalide."
  ],
  "覆写登记格式不受支持。": [
    "Unsupported override registration format.",
    "上書き登録の形式に対応していません。",
    "Format d’enregistrement des surcharges non pris en charge."
  ],
  "AppRoute 覆写登记被更改，请在 Clash Party 中恢复其全局本地脚本设置。": [
    "AppRoute’s override registration changed. Restore its global local-script settings in Clash Party.",
    "AppRoute の上書き登録が変更されています。Clash Party でグローバルなローカルスクリプト設定に戻してください。",
    "L’enregistrement de surcharge AppRoute a changé. Rétablissez ses réglages de script local global dans Clash Party."
  ],
  "AppRoute 应用分流（可独立恢复）": [
    "AppRoute routing (independent recovery)",
    "AppRoute 振り分け（独立復旧可能）",
    "Routage AppRoute (restauration indépendante)"
  ],
  "Clash Party 配置发生变化，请刷新后重新应用。": [
    "Clash Party configuration changed. Refresh and try again.",
    "Clash Party の設定が変わりました。更新して再適用してください。",
    "La configuration Clash Party a changé. Actualisez et réessayez."
  ],
  "无法唯一定位 Clash Party 安装目录。": [
    "Cannot uniquely locate the Clash Party installation.",
    "Clash Party の場所を一意に特定できません。",
    "Impossible d’identifier une installation unique de Clash Party."
  ],
  "Clash Party 安装路径不受支持。": [
    "Unsupported Clash Party installation path.",
    "Clash Party のインストールパスに対応していません。",
    "Chemin d’installation de Clash Party non pris en charge."
  ],
  "Mihomo 未通过候选配置校验，已保留原配置。": [
    "Mihomo rejected the candidate configuration. Original settings preserved.",
    "候補設定が Mihomo の検証に失敗しました。元の設定を保持しています。",
    "Mihomo a rejeté la configuration proposée. Réglages d’origine conservés."
  ],
  "目前真实接入仅支持 Windows。": [
    "Live integration currently supports Windows only.",
    "実環境への接続は現在 Windows のみ対応です。",
    "L’intégration réelle prend actuellement en charge Windows uniquement."
  ],
  "发现多个 Clash Party 实例，请只保留需要接入的实例。": [
    "Multiple Clash Party instances found. Keep only the intended instance.",
    "Clash Party が複数見つかりました。接続するインスタンスのみ残してください。",
    "Plusieurs instances de Clash Party ont été trouvées. Conservez uniquement celle à utiliser."
  ],
  "未找到 Clash Party 内核，请先启动 Clash Party。": [
    "Clash Party core not found. Start Clash Party first.",
    "Clash Party の内核が見つかりません。先に起動してください。",
    "Moteur Clash Party introuvable. Lancez Clash Party d’abord."
  ],
  "内核响应过大": [
    "Core response too large",
    "内核の応答が大きすぎます",
    "Réponse du moteur trop volumineuse"
  ],
  "内核响应中断。": [
    "Core response interrupted.",
    "内核の応答が中断しました。",
    "Réponse du moteur interrompue."
  ],
  "内核请求失败（{0}），配置未确认。": [
    "Core request failed ({0}); configuration unconfirmed.",
    "内核へのリクエスト失敗（{0}）。設定は未確認です。",
    "Échec de la requête au moteur ({0}) ; configuration non confirmée."
  ],
  "内核响应格式错误。": [
    "Invalid core response format.",
    "内核の応答形式が無効です。",
    "Format de réponse du moteur invalide."
  ],
  "无法连接 Clash Party 内核。": [
    "Cannot connect to the Clash Party core.",
    "Clash Party の内核に接続できません。",
    "Impossible de se connecter au moteur Clash Party."
  ],
  "内核请求超时。": [
    "Core request timed out.",
    "内核へのリクエストがタイムアウトしました。",
    "Délai de requête au moteur dépassé."
  ],
  "不支持的后台操作。": [
    "Unsupported backend operation.",
    "対応していないバックエンド操作です。",
    "Opération du service non prise en charge."
  ],
  "本机操作失败，请重试；网络异常时可使用独立恢复入口。": [
    "Local operation failed. Retry; use independent recovery if the network fails.",
    "ローカル操作に失敗しました。再試行してください。ネット異常時は独立復旧を使用できます。",
    "Échec de l’opération locale. Réessayez ; utilisez la restauration indépendante en cas de panne réseau."
  ],
  "不支持的桌面操作。": [
    "Unsupported desktop operation.",
    "対応していないデスクトップ操作です。",
    "Opération de bureau non prise en charge."
  ],
  "请求过大，请分批操作。": [
    "Request too large. Split it into smaller batches.",
    "リクエストが大きすぎます。分割して操作してください。",
    "Requête trop volumineuse. Procédez par lots plus petits."
  ],
  "无效资源地址。": [
    "Invalid resource address.",
    "リソースアドレスが無効です。",
    "Adresse de ressource invalide."
  ],
  "桌面后台已退出，已开始的分流仍有独立恢复保护。请重试。": [
    "The desktop backend exited. Independent recovery still protects started changes. Please retry.",
    "バックエンドが終了しました。開始済みの変更は独立復旧で保護されています。再試行してください。",
    "Le service de bureau s’est arrêté. Les modifications lancées restent protégées par la restauration indépendante. Réessayez."
  ],
  "操作超时，请检查当前状态；不要重复执行恢复中的分流。": [
    "Operation timed out. Check the current status; do not repeat routing changes during recovery.",
    "操作がタイムアウトしました。状態を確認し、復旧中の振り分けを繰り返さないでください。",
    "Opération expirée. Vérifiez l’état ; ne répétez pas les changements pendant une restauration."
  ],
  "无法连接桌面后台。": [
    "Cannot connect to the desktop backend.",
    "デスクトップのバックエンドに接続できません。",
    "Impossible de joindre le service de bureau."
  ],
  "AppRoute 应用分流": [
    "AppRoute · App routing",
    "AppRoute · アプリ振り分け",
    "AppRoute · Routage d’applications"
  ],
  "停用全部 AppRoute 专属分流？": [
    "Disable all AppRoute-specific routing?",
    "AppRoute 専用の振り分けをすべて無効にしますか？",
    "Désactiver tout le routage propre à AppRoute ?"
  ],
  "保留 Clash Party 原有规则和代理配置。收藏与应用列表保留。": [
    "Original Clash Party rules and proxy settings are preserved, along with favorites and the app list.",
    "Clash Party の元のルール・プロキシ設定、お気に入り、アプリ一覧は保持します。",
    "Les règles et paramètres proxy originaux de Clash Party, les favoris et la liste sont conservés."
  ],
  "尚未确认恢复，请使用桌面上的 AppRoute - Restore Network 独立入口。": [
    "Recovery is unconfirmed. Use AppRoute - Restore Network on the desktop.",
    "復旧が未確認です。デスクトップの AppRoute - Restore Network を使用してください。",
    "Restauration non confirmée. Utilisez AppRoute - Restore Network sur le bureau."
  ],
  "桌面请求来源无效。": [
    "Invalid desktop request origin.",
    "デスクトップリクエストの送信元が無効です。",
    "Origine de requête de bureau invalide."
  ],
  "选择应用主程序": [
    "Choose the main executable",
    "主プログラムを選択",
    "Choisir l’exécutable principal"
  ],
  "Windows 应用": [
    "Windows applications",
    "Windows アプリ",
    "Applications Windows"
  ],
  "请选择本机 exe 程序。": [
    "Choose a local exe file.",
    "端末の exe ファイルを選択してください。",
    "Choisissez un fichier exe local."
  ],
  "请通过本机图片地址读取图标。": [
    "Read icons through local image addresses.",
    "ローカルの画像アドレスからアイコンを読み取ってください。",
    "Lisez les icônes via leurs adresses locales."
  ],
  "AppRoute 应用分流 · 双击打开": [
    "AppRoute · Double-click to open",
    "AppRoute · ダブルクリックで開く",
    "AppRoute · Double-cliquez pour ouvrir"
  ],
  "打开 AppRoute": [
    "Open AppRoute",
    "AppRoute を開く",
    "Ouvrir AppRoute"
  ],
  "检查新应用": [
    "Check for new apps",
    "新しいアプリを確認",
    "Rechercher de nouvelles applications"
  ],
  "恢复网络…": [
    "Restore network…",
    "ネットワークを復旧…",
    "Restaurer le réseau…"
  ],
  "打开独立恢复工具目录": [
    "Open offline recovery folder",
    "独立復旧ツールのフォルダーを開く",
    "Ouvrir le dossier de restauration hors ligne"
  ],
  "退出 AppRoute（保留分流规则）": [
    "Quit AppRoute (keep routing rules)",
    "AppRoute を終了（ルールは保持）",
    "Quitter AppRoute (conserver les règles)"
  ],
  "收至托盘": [
    "Minimize to tray",
    "トレイに格納",
    "Réduire dans la zone de notification"
  ],
  "打开托盘菜单": [
    "Open tray menu",
    "トレイメニューを開く",
    "Ouvrir le menu de notification"
  ],
  "退出（保留分流规则）": [
    "Quit (keep routing rules)",
    "終了（ルールは保持）",
    "Quitter (conserver les règles)"
  ],
  "编辑": [
    "Edit",
    "編集",
    "Édition"
  ],
  "撤销": [
    "Undo",
    "元に戻す",
    "Annuler"
  ],
  "复制": [
    "Copy",
    "コピー",
    "Copier"
  ],
  "粘贴": [
    "Paste",
    "貼り付け",
    "Coller"
  ],
  "全选": [
    "Select all",
    "すべて選択",
    "Tout sélectionner"
  ],
  "AppRoute 启动失败": [
    "AppRoute could not start",
    "AppRoute の起動に失敗",
    "Échec du démarrage d’AppRoute"
  ],
  "请保留现有数据并重新打开应用。网络异常时可使用独立恢复入口。": [
    "Preserve existing data and reopen the app. Use independent recovery if the network fails.",
    "データを保持したままアプリを開き直してください。ネット異常時は独立復旧を使えます。",
    "Conservez vos données et rouvrez l’application. Utilisez la restauration indépendante en cas de panne réseau."
  ],
  "无法读取辅助进程，请稍后重试；规则未修改。": [
    "Could not read helper processes. Retry later; rules unchanged.",
    "補助プロセスを読み取れません。後で再試行してください。ルールは変更していません。",
    "Impossible de lire les processus auxiliaires. Réessayez plus tard ; règles inchangées."
  ],
  "自动识别进程目前仅支持 Windows。": [
    "Automatic process detection currently requires Windows.",
    "自動プロセス識別は現在 Windows のみ対応です。",
    "La détection automatique des processus nécessite Windows."
  ],
  "主程序不存在或路径不可读取，请重新扫描。": [
    "Executable missing or unreadable. Scan again.",
    "主プログラムがないか読み取れません。再スキャンしてください。",
    "Exécutable absent ou illisible. Relancez l’analyse."
  ],
  "已按独立安装目录预识别组件，并结合运行中的父子关系核对；只写入各 exe 的精确路径。": [
    "Components were identified in the dedicated installation folder and checked against running parent-child processes. Rules use exact exe paths only.",
    "専用インストール先と実行中の親子関係から識別しました。各 exe の正確なパスのみルールに使います。",
    "Composants identifiés dans le dossier dédié et vérifiés avec les relations parent-enfant. Les règles utilisent uniquement les chemins exe exacts."
  ],
  "扫描应用需要在 Windows 本机运行。": [
    "App scanning must run locally on Windows.",
    "アプリのスキャンは Windows 端末で実行してください。",
    "L’analyse doit être exécutée localement sous Windows."
  ],
  "扫描结果格式错误": [
    "Invalid scan result format",
    "スキャン結果の形式が無効です",
    "Format de résultat d’analyse invalide"
  ],
  "扫描结果包含无效应用": [
    "Scan results contain invalid apps",
    "スキャン結果に無効なアプリがあります",
    "L’analyse contient des applications invalides"
  ],
  "AppRoute 离线恢复：正在停用本工具的专属分流并重新加载原有配置。": [
    "AppRoute offline recovery: disabling AppRoute rules and reloading the original configuration.",
    "AppRoute オフライン復旧：専用ルールを無効化し、元の設定を再読み込みしています。",
    "Restauration hors ligne AppRoute : désactivation des règles AppRoute et rechargement de la configuration originale."
  ],
  "用法：recovery.cjs recover | doctor": [
    "Usage: recovery.cjs recover | doctor",
    "使い方：recovery.cjs recover | doctor",
    "Utilisation : recovery.cjs recover | doctor"
  ],
  "恢复未完成": [
    "Recovery incomplete",
    "復旧未完了",
    "Restauration incomplète"
  ],
  "AppRoute 离线恢复\r\n双击 Restore-Network.cmd：停用 AppRoute 自己的分流规则，重新加载当前 Clash Party 配置。\r\n不需要网络、ChatGPT、项目目录或 npm。\r\n命令行自检：node.exe recovery.cjs doctor\r\n请保留此目录。恢复不会关闭系统代理或重置网卡。\r\n": [
    "AppRoute offline recovery. Run Restore-Network.cmd to disable AppRoute rules and reload the current Clash Party configuration. No internet, ChatGPT, project folder or npm needed. Diagnose with node.exe recovery.cjs doctor. Keep this directory. Recovery does not disable the system proxy or reset adapters.",
    "AppRoute オフライン復旧。Restore-Network.cmd で専用ルールを無効にし、現在の Clash Party 設定を読み込みます。ネット・ChatGPT・プロジェクト・npm は不要です。診断は node.exe recovery.cjs doctor。このフォルダーを保管してください。システムプロキシの無効化やアダプターのリセットは行いません。",
    "Restauration hors ligne AppRoute. Lancez Restore-Network.cmd pour désactiver les règles AppRoute et recharger Clash Party. Aucun Internet, ChatGPT, projet ni npm nécessaire. Diagnostic : node.exe recovery.cjs doctor. Conservez ce dossier. Le proxy système et les adaptateurs ne sont pas réinitialisés."
  ],
  "独立恢复文件未能完整核对，取消应用。": [
    "Independent recovery files could not be fully verified. Apply canceled.",
    "独立復旧ファイルを完全に確認できません。適用を中止しました。",
    "Vérification des fichiers de restauration incomplète. Application annulée."
  ],
  "独立恢复守护进程未就绪，已取消应用。": [
    "Independent recovery watchdog is not ready. Apply canceled.",
    "独立復旧監視が準備できていません。適用を中止しました。",
    "La surveillance de restauration n’est pas prête. Application annulée."
  ],
  "请使用不超过 512 KB 的 PNG 图片。": [
    "Use a PNG no larger than 512 KB.",
    "512 KB 以下の PNG を使ってください。",
    "Utilisez un PNG de 512 Ko maximum."
  ],
  "图片不是有效的 PNG。": [
    "Not a valid PNG image.",
    "有効な PNG 画像ではありません。",
    "Image PNG invalide."
  ],
  "图片尺寸不能超过 512 × 512。": [
    "Image dimensions must not exceed 512 × 512.",
    "画像は 512 × 512 以下にしてください。",
    "Dimensions maximales : 512 × 512."
  ],
  "请使用非交错 PNG，或在页面中重新选择图片。": [
    "Use a non-interlaced PNG or select the image again in the app.",
    "非インターレース PNG を使うか、画面で画像を選び直してください。",
    "Utilisez un PNG non entrelacé ou sélectionnez à nouveau l’image."
  ],
  "PNG 数据结构无效。": [
    "Invalid PNG structure.",
    "PNG 構造が無効です。",
    "Structure PNG invalide."
  ],
  "PNG 数据不完整。": [
    "Incomplete PNG data.",
    "PNG データが不完全です。",
    "Données PNG incomplètes."
  ],
  "图片内容损坏，无法读取。": [
    "Image data is corrupt and cannot be read.",
    "画像が破損して読み取れません。",
    "Image corrompue et illisible."
  ],
  "图片完全透明，请选择有可见内容的图标。": [
    "The image is fully transparent. Choose an icon with visible content.",
    "画像が完全に透明です。見える内容のある画像を選択してください。",
    "L’image est entièrement transparente. Choisissez une icône visible."
  ],
  "应用标识无效。": [
    "Invalid app identifier.",
    "アプリ識別子が無効です。",
    "Identifiant d’application invalide."
  ],
  "图标索引无法读取，请保留本机 icons 目录以便恢复。": [
    "Cannot read the icon index. Preserve the local icons folder for recovery.",
    "アイコン索引を読み取れません。復旧のため icons フォルダーを保持してください。",
    "Index des icônes illisible. Conservez le dossier icons pour la récupération."
  ],
  "无效图标标识。": [
    "Invalid icon identifier.",
    "アイコン識別子が無効です。",
    "Identifiant d’icône invalide."
  ],
  "图标缓存损坏。": [
    "Icon cache is corrupt.",
    "アイコンキャッシュが破損しています。",
    "Cache des icônes corrompu."
  ],
  "优先图标缓存损坏，已回退": [
    "Preferred icon cache was corrupt; fallback used",
    "優先アイコンが破損したため代替を使用",
    "Cache prioritaire corrompu ; icône de remplacement utilisée"
  ],
  "分辨率较低，可手动替换": [
    "Low resolution; you can replace it manually",
    "低解像度です。手動で変更できます",
    "Faible résolution ; remplacement manuel possible"
  ],
  "本次提取失败，保留上次缓存": [
    "Extraction failed; previous cache retained",
    "抽出失敗。以前のキャッシュを保持",
    "Extraction échouée ; cache précédent conservé"
  ],
  "使用你指定的图片": [
    "Using your selected image",
    "指定した画像を使用",
    "Utilise votre image"
  ],
  "浅色图形已补充对比底色": [
    "Contrast background added for a light glyph",
    "淡色図形にコントラスト用の背景を追加",
    "Fond contrasté ajouté au symbole clair"
  ],
  "已解码并检查本机图标": [
    "Local icon decoded and checked",
    "端末のアイコンを読み取り確認済み",
    "Icône locale décodée et vérifiée"
  ],
  "缓存损坏，可重新检查或替换": [
    "Cache corrupt; check again or replace",
    "キャッシュ破損。再確認または変更できます",
    "Cache corrompu ; revérifiez ou remplacez"
  ],
  "使用随软件附带的公共图标": [
    "Using an icon bundled with the app",
    "同梱の公開アイコンを使用",
    "Utilise une icône fournie avec l’application"
  ],
  "尚未找到专属图标，请补充": [
    "No specific icon found yet; choose one",
    "専用アイコン未検出。選択してください",
    "Aucune icône spécifique trouvée ; choisissez-en une"
  ],
  "应用列表无效。": [
    "Invalid app list.",
    "アプリ一覧が無効です。",
    "Liste d’applications invalide."
  ],
  "无效应用标识。": [
    "Invalid app identity.",
    "アプリの識別情報が無効です。",
    "Identité d’application invalide."
  ],
  "应用不存在，请刷新列表。": [
    "App not found. Refresh the list.",
    "アプリがありません。一覧を更新してください。",
    "Application introuvable. Actualisez la liste."
  ],
  "应用列表资料无效。": [
    "Invalid application inventory data.",
    "アプリ一覧のデータが無効です。",
    "Données d’inventaire invalides."
  ],
  "本地状态损坏，请运行离线恢复。": [
    "Local state is corrupt. Run offline recovery.",
    "ローカル状態が破損しています。オフライン復旧を実行してください。",
    "État local corrompu. Lancez la restauration hors ligne."
  ],
  "恢复编号无效。": [
    "Invalid recovery identifier.",
    "復旧識別子が無効です。",
    "Identifiant de restauration invalide."
  ],
  "恢复工具尚未构建，请先运行 npm run recovery:build。": [
    "Recovery tools are not built yet. Run npm run recovery:build first.",
    "復旧ツールが未ビルドです。npm run recovery:build を実行してください。",
    "Outils de restauration non construits. Exécutez npm run recovery:build."
  ],
  "专用代理策略未确认加载，请重新应用或恢复。": [
    "Dedicated proxy strategy loading is unconfirmed. Apply again or restore.",
    "専用戦略の読み込みが未確認です。再適用または復旧してください。",
    "Chargement de la stratégie dédiée non confirmé. Réappliquez ou restaurez."
  ],
  "订阅中有 {0} 个候选节点已消失，请重新选择；全部消失时拒绝连接，不改为直连。": [
    "{0} candidates disappeared from the subscription. Select again. If all disappear, connections are rejected rather than sent directly.",
    "サブスクリプションから候補が {0} 個なくなりました。再選択してください。全候補が消えた場合は直接接続せず拒否します。",
    "{0} candidats ont disparu de l’abonnement. Refaites la sélection. Si tous disparaissent, les connexions sont refusées, sans passage en direct."
  ],
  "所有候选节点最近探测均失败；等待内核重试或更换节点，不自动直连。": [
    "Recent probes failed for every candidate. Wait for a core retry or select other nodes. No automatic direct fallback.",
    "全候補の直近測定が失敗しました。内核の再試行を待つかノードを変更してください。自動で直接接続にはしません。",
    "Les tests récents de tous les candidats ont échoué. Attendez une nouvelle tentative ou changez les nœuds. Aucun repli direct automatique."
  ],
  "未知目标": [
    "Unknown target",
    "不明な対象",
    "Cible inconnue"
  ],
  "当前内核不是规则模式，应用规则不会按预期执行。": [
    "The core is not in Rule mode; app rules will not work as expected.",
    "内核がルールモードではないため、振り分けが意図どおりに動作しません。",
    "Le moteur n’est pas en mode Règles ; le routage ne fonctionnera pas comme prévu."
  ],
  "检测到 {0} 条历史 AppRoute 规则仍在运行，但本机管理记录为空。当前分流无法从列表确认；请核对记录，或使用恢复网络停用历史规则后重新设置。": [
    "{0} historical AppRoute rules are active, but local records are empty. Review the records or disable historical rules with Restore network before configuring again.",
    "過去の AppRoute ルールが {0} 件動作中ですが管理記録がありません。記録を確認するか復旧してから再設定してください。",
    "{0} anciennes règles AppRoute sont actives sans enregistrements locaux. Vérifiez les données ou désactivez ces règles via la restauration avant de reconfigurer."
  ],
  "代理组或成员不存在，跟随尚未确认。订阅重新生成时会跳过失效目标、沿用原有规则；请重新绑定有效组。": [
    "Group or member missing; following is unconfirmed. Regeneration skips invalid targets and uses original rules. Bind a valid group again.",
    "グループかメンバーがなく、追従は未確認です。再生成時は無効な対象をスキップして元のルールを使用します。有効なグループを関連付けてください。",
    "Groupe ou membre absent ; suivi non confirmé. La régénération ignore les cibles invalides et utilise les règles d’origine. Associez un groupe valide."
  ],
  "规则与运行内核不一致，请检查覆写启用状态或恢复后重新应用。": [
    "Rules differ from the running core. Check overrides or restore and apply again.",
    "動作中の内核とルールが異なります。上書きの有効状態を確認するか、復旧して再適用してください。",
    "Les règles diffèrent du moteur actif. Vérifiez les surcharges ou restaurez puis réappliquez."
  ],
  "当前规则已加载，持久化尚未验证。首次登记后请正常退出并重新打开 Clash Party，再检查规则是否仍已加载。": [
    "Rules are loaded; persistence is not verified yet. After first registration, quit and reopen Clash Party normally, then check rule loading again.",
    "ルールは読込済みですが保持は未検証です。初回登録後に Clash Party を正常終了して開き直し、再確認してください。",
    "Règles chargées ; persistance non vérifiée. Après le premier enregistrement, quittez normalement Clash Party puis rouvrez-le et vérifiez les règles."
  ],
  "当前使用系统代理；不遵循系统代理的软件可能不会进入 Clash，需以实际连接检查为准。": [
    "System proxy is in use. Apps that ignore it may not enter Clash; verify actual connections.",
    "システムプロキシを使用中です。従わないアプリは Clash に入らない可能性があります。実際の接続で確認してください。",
    "Le proxy système est utilisé. Les applications qui l’ignorent peuvent contourner Clash ; vérifiez les connexions réelles."
  ],
  "Clash Party 控制连接": [
    "Clash Party control connection",
    "Clash Party 制御接続",
    "Connexion de contrôle Clash Party"
  ],
  "已连接，当前模式 {0}": [
    "Connected; current mode: {0}",
    "接続済み。現在のモード：{0}",
    "Connecté ; mode actuel : {0}"
  ],
  "应用规则与代理策略加载": [
    "App rules and proxy strategy loading",
    "アプリルールと戦略の読み込み",
    "Chargement des règles et de la stratégie"
  ],
  "{0} 条历史规则仍在内核运行，但缺少对应管理记录": [
    "{0} historical rules are active without management records",
    "管理記録のない過去ルールが {0} 件動作中",
    "{0} anciennes règles actives sans enregistrements"
  ],
  "核对专属规则和已保存的代理策略": [
    "Check app-specific rules and the saved strategy",
    "専用ルールと保存済み戦略を照合",
    "Vérifier les règles spécifiques et la stratégie enregistrée"
  ],
  "当前出口 HTTPS 探测": [
    "HTTPS probe through the current outbound",
    "現在の出口で HTTPS 測定",
    "Test HTTPS via la sortie actuelle"
  ],
  "国内直连 HTTPS 探测": [
    "HTTPS probe through a domestic direct connection",
    "国内の直接接続で HTTPS 測定",
    "Test HTTPS en connexion directe locale"
  ],
  "收到目标响应，{0} ms；不等同于所有应用均正常": [
    "Target responded in {0} ms; this does not verify every app",
    "対象が {0} ms で応答。全アプリの正常性は保証しません",
    "Réponse en {0} ms ; cela ne valide pas toutes les applications"
  ],
  "探测失败：可能是网络、目标站点或出口异常": [
    "Probe failed: network, target site or outbound may be unavailable",
    "測定失敗：ネットワーク・対象サイト・出口の問題が考えられます",
    "Test échoué : réseau, site cible ou sortie potentiellement indisponible"
  ],
  "独立离线恢复入口": [
    "Independent offline recovery entry",
    "独立オフライン復旧の入口",
    "Accès de restauration hors ligne indépendant"
  ],
  "一次请选择 1 至 100 个应用。": [
    "Select 1 to 100 apps at a time.",
    "一度に 1～100 アプリを選択してください。",
    "Sélectionnez de 1 à 100 applications à la fois."
  ],
  "请求包含重复应用。": [
    "Request contains duplicate apps.",
    "リクエストに重複アプリがあります。",
    "La requête contient des doublons."
  ],
  "状态已变化或仍有恢复检查，请稍后重试。": [
    "State changed or recovery is still being checked. Retry later.",
    "状態が変化したか復旧確認中です。後で再試行してください。",
    "L’état a changé ou la restauration est en cours de vérification. Réessayez plus tard."
  ],
  "网络基线检查未通过，暂未修改设置。": [
    "Network baseline check failed. No settings changed.",
    "適用前のネットワーク確認に失敗。設定は変更していません。",
    "Échec du contrôle réseau initial. Aucun paramètre modifié."
  ],
  "候选节点探测均未通过，原策略保留。": [
    "All candidate probes failed. Original strategy preserved.",
    "全候補の測定に失敗。元の戦略を保持しました。",
    "Tous les tests candidats ont échoué. Stratégie originale conservée."
  ],
  "当前直连出口不可用，暂未修改设置。": [
    "The direct outbound is unavailable. No settings changed.",
    "直接接続の出口が使えません。設定は変更していません。",
    "Sortie directe indisponible. Aucun paramètre modifié."
  ],
  "所选代理出口不可用，请更换出口。": [
    "Selected proxy outbound is unavailable. Choose another.",
    "選択した出口が使えません。別の出口を選んでください。",
    "Sortie proxy indisponible. Choisissez-en une autre."
  ],
  "未取得恢复事务，不能确认应用。": [
    "No recovery transaction found. Cannot confirm the change.",
    "復旧トランザクションがありません。適用を確定できません。",
    "Transaction de restauration introuvable. Modification non confirmable."
  ],
  "新代理策略的出口检查未通过。": [
    "The new strategy failed its outbound check.",
    "新しい戦略の出口確認に失敗しました。",
    "Échec du contrôle de sortie de la nouvelle stratégie."
  ],
  "应用后网络检查未通过。": [
    "Post-apply network check failed.",
    "適用後のネットワーク確認に失敗しました。",
    "Échec du contrôle réseau après application."
  ],
  "原有代理出口选择发生变化。": [
    "An original proxy selection changed.",
    "元のプロキシ選択が変化しました。",
    "Une sélection proxy d’origine a changé."
  ],
  "发现不符合设置的新连接。": [
    "New connections inconsistent with settings were observed.",
    "設定と一致しない新しい接続を検出しました。",
    "De nouvelles connexions non conformes ont été observées."
  ],
  "规则已加载并通过网络检查；实际分流以新连接证据为准。": [
    "Rules loaded and network checks passed. Actual routing still depends on new-connection evidence.",
    "ルール読み込みとネットワーク確認に成功。実際の振り分けは新規接続の証拠で確認してください。",
    "Règles chargées et contrôles réseau réussis. Le routage réel reste à confirmer par les nouvelles connexions."
  ],
  "自动恢复尚未确认，请使用“恢复网络”或桌面离线恢复入口。": [
    "Automatic recovery is unconfirmed. Use Restore network or the desktop offline recovery tool.",
    "自動復旧が未確認です。画面の復旧かデスクトップの独立復旧を使用してください。",
    "Restauration automatique non confirmée. Utilisez la restauration réseau ou l’outil hors ligne du bureau."
  ],
  "操作失败。": [
    "Operation failed.",
    "操作に失敗しました。",
    "L’opération a échoué."
  ],
  "已自动恢复上一次设置。": [
    "Previous settings restored automatically.",
    "前の設定に自動で戻しました。",
    "Réglages précédents rétablis automatiquement."
  ],
  "原设置保留。": [
    "Original settings preserved.",
    "元の設定を保持しました。",
    "Réglages d’origine conservés."
  ],
  "请检查恢复状态。": [
    "Check recovery status.",
    "復旧状態を確認してください。",
    "Vérifiez l’état de restauration."
  ],
  "代理策略必须同时更新全部代理应用。": [
    "A strategy change must update all proxy apps together.",
    "戦略変更ではすべてのプロキシアプリを同時に更新する必要があります。",
    "Un changement de stratégie doit mettre à jour toutes les applications proxy ensemble."
  ],
  "请先保留或恢复上一轮试运行设置。": [
    "Confirm or restore the previous trial first.",
    "先に前回の試行を確定または復旧してください。",
    "Confirmez ou restaurez d’abord l’essai précédent."
  ],
  "页面状态已过期，请刷新后重试。": [
    "Page state is outdated. Refresh and retry.",
    "画面の状態が古くなりました。更新して再試行してください。",
    "L’état affiché est périmé. Actualisez et réessayez."
  ],
  "请先选择应用。": [
    "Select apps first.",
    "先にアプリを選択してください。",
    "Sélectionnez d’abord des applications."
  ],
  "磁盘与运行中的规则不一致，已停止修改。请先在 Clash Party 重新加载配置，再重试。": [
    "Disk and runtime rules differ. Changes stopped. Reload the configuration in Clash Party before retrying.",
    "ディスクと動作中のルールが異なります。変更を停止しました。Clash Party で設定を再読み込みして再試行してください。",
    "Les règles du disque et du moteur diffèrent. Modifications arrêtées. Rechargez la configuration dans Clash Party puis réessayez."
  ],
  "磁盘与运行中的代理组不一致，已停止修改。请先在 Clash Party 重新加载配置。": [
    "Disk and runtime groups differ. Changes stopped. Reload the configuration in Clash Party.",
    "ディスクと動作中のグループが異なります。変更を停止しました。Clash Party で設定を再読み込みしてください。",
    "Les groupes du disque et du moteur diffèrent. Modifications arrêtées. Rechargez la configuration dans Clash Party."
  ],
  "需要 Clash Party 的规则模式及进程识别；AppRoute 不会自动切换全局网络设置。": [
    "Clash Party Rule mode and process identification are required. AppRoute does not switch global network settings automatically.",
    "Clash Party のルールモードとプロセス識別が必要です。AppRoute はグローバル設定を自動変更しません。",
    "Le mode Règles et l’identification des processus sont nécessaires. AppRoute ne modifie pas automatiquement les paramètres réseau globaux."
  ],
  "磁盘配置与内核模式或代理端口不同，请先在 Clash Party 重新加载配置。": [
    "Disk configuration differs from the core mode or proxy port. Reload the configuration in Clash Party.",
    "ディスク設定と内核のモード・ポートが異なります。Clash Party で再読み込みしてください。",
    "La configuration du disque diffère du mode ou du port du moteur. Rechargez-la dans Clash Party."
  ],
  "候选节点已经变化或不是远端节点，请刷新列表后重选。": [
    "Candidates changed or are not remote nodes. Refresh and select again.",
    "候補が変わったか遠隔ノードではありません。更新して選び直してください。",
    "Les candidats ont changé ou ne sont pas distants. Actualisez et refaites la sélection."
  ],
  "请选择有效代理组，并统一更新已有代理应用。": [
    "Choose a valid group and update all existing proxy apps together.",
    "有効なグループを選び、既存のプロキシアプリを一括更新してください。",
    "Choisissez un groupe valide et mettez à jour toutes les applications proxy ensemble."
  ],
  "代理出口不存在或类型不支持，请重新选择。": [
    "Proxy outbound missing or unsupported. Select again.",
    "出口がないか非対応です。選び直してください。",
    "Sortie proxy absente ou non prise en charge. Refaites la sélection."
  ],
  "内核运行配置发生变化，已取消本次应用。": [
    "Runtime configuration changed. This operation was canceled.",
    "動作中の設定が変わりました。今回の適用を中止しました。",
    "La configuration active a changé. Opération annulée."
  ],
  "内核未加载预期规则或代理策略。": [
    "The core did not load the expected rules or strategy.",
    "内核が期待するルール・戦略を読み込みませんでした。",
    "Le moteur n’a pas chargé les règles ou la stratégie attendues."
  ],
  "原有规则未完整保留，正在恢复。": [
    "Original rules were not fully preserved. Restoring.",
    "元のルールを完全に保持できませんでした。復旧中です。",
    "Les règles d’origine n’ont pas été entièrement conservées. Restauration en cours."
  ],
  "应用失败且内核恢复未确认，请立即运行独立恢复工具。": [
    "Apply failed and core recovery is unconfirmed. Run independent recovery immediately.",
    "適用失敗かつ内核の復旧が未確認です。独立復旧をすぐに実行してください。",
    "Échec de l’application et restauration du moteur non confirmée. Lancez immédiatement la restauration indépendante."
  ],
  "这次试运行已结束。": [
    "This trial has already ended.",
    "この試行は終了しています。",
    "Cet essai est déjà terminé."
  ],
  "试运行已超时，设置已恢复。": [
    "Trial timed out. Settings restored.",
    "試行がタイムアウトしました。設定を戻しました。",
    "Essai expiré. Réglages restaurés."
  ],
  "规则或策略状态异常，不能确认保留。": [
    "Rules or strategy are inconsistent. Cannot confirm retention.",
    "ルールまたは戦略が異常です。保持を確定できません。",
    "Règles ou stratégie incohérentes. Conservation non confirmable."
  ],
  "覆写脚本出现外部修改，已停止覆盖。": [
    "External changes detected in the override script. Overwrite stopped.",
    "上書きスクリプトに外部変更を検出しました。上書きを停止しました。",
    "Modification externe du script détectée. Écriture arrêtée."
  ],
  "旧规则或代理策略未确认": [
    "Previous rules or strategy unconfirmed",
    "以前のルールまたは戦略は未確認",
    "Anciennes règles ou stratégie non confirmées"
  ],
  "持久化规则已恢复；内核未确认，请运行离线恢复或在 Clash Party 重新加载。": [
    "Persistent rules restored; core unconfirmed. Run offline recovery or reload in Clash Party.",
    "永続ルールは戻しましたが内核は未確認です。独立復旧または Clash Party で再読み込みしてください。",
    "Règles persistantes restaurées ; moteur non confirmé. Lancez la restauration hors ligne ou rechargez Clash Party."
  ],
  "持久化规则已恢复，但无法确认内核；请运行离线恢复工具。": [
    "Persistent rules restored, but core state is unconfirmed. Run offline recovery.",
    "永続ルールは復旧しましたが内核を確認できません。オフライン復旧を実行してください。",
    "Règles persistantes restaurées, mais moteur non confirmé. Lancez la restauration hors ligne."
  ],
  "覆写文件不是 AppRoute 所有，未覆盖。": [
    "Override file is not owned by AppRoute. It was not overwritten.",
    "上書きファイルは AppRoute 所有ではないため変更していません。",
    "Le fichier de surcharge n’appartient pas à AppRoute. Il n’a pas été écrasé."
  ],
  "原有规则未完整恢复": [
    "Original rules were not fully restored",
    "元のルールが完全には復旧していません",
    "Les règles d’origine n’ont pas été entièrement restaurées"
  ],
  "已停用 AppRoute 专属规则，并重新加载当前 Clash Party 原有配置。请自检或打开网页确认网络。": [
    "AppRoute rules disabled and the current original Clash Party configuration reloaded. Run diagnostics or open a website to confirm connectivity.",
    "専用ルールを無効にし、現在の Clash Party の元設定を読み込みました。診断や Web 閲覧で接続を確認してください。",
    "Règles AppRoute désactivées et configuration actuelle de Clash Party rechargée. Lancez un diagnostic ou ouvrez un site pour vérifier la connexion."
  ],
  "AppRoute 持久化规则已停用，但内核恢复未确认。请在 Clash Party 重新加载配置或启动内核；原有订阅、系统代理和 TUN 设置未被清空。": [
    "AppRoute persistent rules disabled, but core recovery is unconfirmed. Reload the configuration or start the core in Clash Party. Subscriptions, system proxy and TUN settings were not cleared.",
    "永続ルールは無効にしましたが内核の復旧は未確認です。Clash Party で再読み込みまたは内核を起動してください。サブスクリプション・システムプロキシ・TUN は削除していません。",
    "Règles persistantes AppRoute désactivées, mais restauration du moteur non confirmée. Rechargez la configuration ou démarrez le moteur dans Clash Party. Abonnements, proxy système et TUN conservés."
  ],
  "配置已被其他程序修改，请刷新后重试。": [
    "Another program changed the configuration. Refresh and retry.",
    "別のプログラムが設定を変更しました。更新して再試行してください。",
    "Un autre programme a modifié la configuration. Actualisez et réessayez."
  ],
  "另一个应用或恢复操作仍在运行，请稍后重试。": [
    "Another apply or recovery operation is running. Retry later.",
    "別の適用・復旧処理が動作中です。後で再試行してください。",
    "Une autre application de réglages ou restauration est en cours. Réessayez plus tard."
  ],
  "显示语言": [
    "Display language",
    "表示言語",
    "Langue d’affichage"
  ],
  "跟随系统": [
    "System language",
    "システムに従う",
    "Langue du système"
  ],
  "语言偏好保存失败，当前语言保持不变。": [
    "Could not save the language preference. The current language is unchanged.",
    "言語設定を保存できません。現在の言語を維持します。",
    "Impossible d’enregistrer la langue. La langue actuelle est conservée."
  ],
  "语言设置无法读取，请保留原文件后重试。": [
    "Cannot read language settings. Preserve the original file and retry.",
    "言語設定を読み取れません。元のファイルを保持して再試行してください。",
    "Impossible de lire les paramètres de langue. Conservez le fichier original et réessayez."
  ],
  "不支持的显示语言。": [
    "Unsupported display language.",
    "対応していない表示言語です。",
    "Langue d’affichage non prise en charge."
  ],
  "已选择 {0} 个应用": [
    "Selected apps: {0}",
    "選択済みアプリ：{0} 件",
    "Applications sélectionnées : {0}"
  ],
  "当前视图 {0} 个 · 本机共 {1} 个": [
    "Showing {0} of {1} apps",
    "表示中 {0} 件 · 合計 {1} 件",
    "{0} applications affichées sur {1}"
  ],
  "规则已加载 · {0} 个应用": [
    "Rules loaded · {0} apps",
    "ルール読込済み · {0} アプリ",
    "Règles chargées · {0} applications"
  ],
  "{0} 个进程": [
    "Processes: {0}",
    "プロセス：{0} 件",
    "Processus : {0}"
  ],
  "{0} 个应用已设分流": [
    "Apps with routing: {0}",
    "振り分け設定済み：{0} 件",
    "Applications configurées : {0}"
  ],
  "{0} 个应用有管理记录": [
    "Apps with records: {0}",
    "管理記録あり：{0} 件",
    "Applications avec enregistrements : {0}"
  ],
  "共 {0} 个结果": [
    "Results: {0}",
    "結果：{0} 件",
    "Résultats : {0}"
  ],
  "未知技术错误，原始诊断：{0}": [
    "Unrecognized technical error. Original diagnostic: {0}",
    "未分類の技術エラー。元の診断：{0}",
    "Erreur technique non reconnue. Diagnostic original : {0}"
  ],
  "已设置": [
    "Configured",
    "設定済み",
    "Configurées"
  ],
  "仅显示已设置专属分流的应用": [
    "Apps with dedicated routing only",
    "専用ルールを設定したアプリのみ",
    "Applications avec routage dédié uniquement"
  ],
  "选择直接联网或跟随代理组的应用显示在“已设置”中。收藏仅用于单独筛选，不改变联网方式。": [
    "Configured lists apps using Direct or Follow proxy group. Favorites are a separate filter and do not change routing.",
    "「設定済み」には直接接続またはプロキシグループに従うアプリを表示します。お気に入りは独立した絞り込みで、接続方式は変更しません。",
    "La vue Configurées contient les applications en accès direct ou suivant un groupe proxy. Les favoris servent uniquement de filtre."
  ],
  "从全部应用选择联网方式，设置成功后会出现在这里": [
    "Choose a routing mode in All apps to add an app here.",
    "すべてのアプリで接続方式を設定すると、ここに表示されます。",
    "Choisissez un mode dans Toutes les applications pour ajouter une application ici."
  ],
  "已加入收藏": [
    "Added to favorites",
    "お気に入りに追加しました",
    "Ajouté aux favoris"
  ],
  "列表分类": [
    "List membership",
    "一覧の分類",
    "Classement"
  ],
  "“已设置”包含哪些应用？": [
    "Which apps are in Configured?",
    "「設定済み」には何が表示されますか？",
    "Que contient la vue Configurées ?"
  ],
  "新发现": [
    "New",
    "新しく検出",
    "Nouvelle"
  ],
  "等待应用联网": [
    "Waiting for app traffic",
    "アプリの通信待ち",
    "En attente de trafic"
  ],
  "代理组已失效": [
    "Proxy group unavailable",
    "プロキシグループが無効",
    "Groupe proxy indisponible"
  ],
  "组消失后拒绝匹配的新连接，请重新选择代理组。": [
    "Matching new connections are rejected when the group disappears. Select a valid group.",
    "グループが消えた場合、一致する新規接続を拒否します。グループを選び直してください。",
    "Les nouvelles connexions correspondantes sont refusées si le groupe disparaît. Sélectionnez un groupe valide."
  ],
  "组消失后沿用原有规则，请重新选择代理组。": [
    "Original rules apply when the group disappears. Select a valid group.",
    "グループが消えた場合、元のルールに従います。選び直してください。",
    "Les règles initiales s’appliquent si le groupe disparaît. Sélectionnez un groupe valide."
  ],
  "节点探测失败": [
    "Node check failed",
    "ノードの確認に失敗",
    "Échec du test du nœud"
  ],
  "代理组仍存在；手动组需要换节点，自动组由 Mihomo 继续探测。": [
    "The group still exists. Select another node in a manual group; Mihomo continues checking automatic groups.",
    "グループは存在します。手動グループはノードを変更してください。自動グループは Mihomo が検査を継続します。",
    "Le groupe existe. Changez de nœud pour un groupe manuel ; Mihomo poursuit les tests des groupes automatiques."
  ],
  "代理组消失时": [
    "When the proxy group disappears",
    "グループが消えた場合",
    "Si le groupe proxy disparaît"
  ],
  "停止匹配的新连接": [
    "Block matching new connections",
    "一致する新規接続を拒否",
    "Bloquer les nouvelles connexions correspondantes"
  ],
  "配置重生成后使用 REJECT，重新选择有效代理组后恢复。": [
    "Uses REJECT after configuration regeneration. Select a valid group to restore routing.",
    "設定の再生成後に REJECT を使用します。有効なグループを選ぶと復旧します。",
    "Utilise REJECT après régénération de la configuration. Sélectionnez un groupe valide pour rétablir le routage."
  ],
  "可能直连或使用其他出口，具体由 Clash Party 原规则决定。": [
    "May connect directly or use another outlet, according to the original Clash Party rules.",
    "直接接続または別の出口を使用する場合があります。Clash Party の元のルールに従います。",
    "Peut utiliser un accès direct ou une autre sortie, selon les règles initiales de Clash Party."
  ],
  "仅处理整个代理组消失。单个节点失败仍由组内手动、故障备用或延迟策略处理。": [
    "Applies only when the whole group disappears. Node failures follow the group’s manual, fallback or latency strategy.",
    "グループ全体の消失のみが対象です。ノードの障害はグループの手動・フェイルオーバー・遅延優先設定で処理します。",
    "Concerne uniquement la disparition du groupe entier. Les pannes de nœuds suivent la stratégie manuelle, de secours ou de latence du groupe."
  ],
  "开始使用": [
    "Get started",
    "使い始める",
    "Premiers pas"
  ],
  "① 确认 Clash Party 已连接": [
    "1. Check the Clash Party connection",
    "① Clash Party の接続を確認",
    "1. Vérifier la connexion à Clash Party"
  ],
  "② 需要代理时，先选择代理策略": [
    "2. Choose a strategy if you need a proxy",
    "② プロキシが必要なら戦略を選択",
    "2. Choisir une stratégie si un proxy est nécessaire"
  ],
  "③ 在全部应用中选择联网方式": [
    "3. Choose routing in All apps",
    "③ すべてのアプリで接続方式を選択",
    "3. Choisir le routage dans Toutes les applications"
  ],
  "连接概况": [
    "Overview",
    "接続概要",
    "Vue d’ensemble"
  ],
  "控制接口正常": [
    "Control API connected",
    "制御 API 接続済み",
    "API de contrôle connectée"
  ],
  "当前节点": [
    "Current node",
    "現在のノード",
    "Nœud actuel"
  ],
  "连接参数": [
    "Connection parameters",
    "接続パラメーター",
    "Paramètres de connexion"
  ],
  "应用规则": [
    "App rules",
    "アプリのルール",
    "Règles des applications"
  ],
  "个应用已设置": [
    "apps configured",
    "個のアプリを設定済み",
    "applications configurées"
  ],
  "规则加载与实际连接分别验证。等待应用联网时，可打开该应用并建立新连接。": [
    "Rule loading and live connections are verified separately. Open the app and start a new connection to verify traffic.",
    "ルールの読み込みと実際の接続は別々に検証します。アプリを開いて新しい通信を開始してください。",
    "Le chargement des règles et les connexions sont vérifiés séparément. Ouvrez l’application et démarrez une nouvelle connexion."
  ],
  "验证说明": [
    "Verification details",
    "検証の説明",
    "Détails de vérification"
  ],
  "管理记录需要核对": [
    "Management records need checking",
    "管理記録の確認が必要",
    "Vérification des enregistrements requise"
  ],
  "核对并恢复记录": [
    "Check and restore records",
    "確認して記録を復元",
    "Vérifier et restaurer les enregistrements"
  ],
  "先核对当前规则，再恢复记录；不会重新应用旧缓存。": [
    "Verify current rules before restoring records. Cached routing is never replayed.",
    "現在のルールを確認してから記録を復元します。古いキャッシュは再適用しません。",
    "Vérifiez les règles actuelles avant de restaurer les enregistrements. Le cache ne sera pas réappliqué."
  ],
  "恢复对应管理记录": [
    "Restore matching records",
    "対応する管理記録を復元",
    "Restaurer les enregistrements correspondants"
  ],
  "核对无误，恢复记录": [
    "Confirm and restore records",
    "確認して記録を復元",
    "Confirmer et restaurer"
  ],
  "仅补回下面的管理记录，不重载或改写当前分流。损坏原文保留在本机备份。": [
    "Only restores the records below, without reloading or changing routing. Damaged originals remain in local backups.",
    "下記の記録のみ復元し、現在のルールは再読み込み・変更しません。破損した原文はローカルに保存します。",
    "Restaure uniquement les enregistrements ci-dessous sans modifier le routage. Les originaux endommagés restent sauvegardés localement."
  ],
  "管理记录已恢复": [
    "Management records restored",
    "管理記録を復元しました",
    "Enregistrements restaurés"
  ],
  "恢复与诊断": [
    "Recovery & diagnostics",
    "復旧と診断",
    "Récupération et diagnostic"
  ],
  "已准备": [
    "Ready",
    "準備完了",
    "Prêt"
  ],
  "尚未准备": [
    "Not prepared",
    "未準備",
    "Non préparé"
  ],
  "恢复尚未确认，请运行网络自检或离线恢复。": [
    "Recovery is not confirmed. Run network checks or offline recovery.",
    "復旧を確認できていません。ネットワーク診断またはオフライン復旧を実行してください。",
    "La récupération n’est pas confirmée. Lancez le diagnostic réseau ou la récupération hors ligne."
  ],
  "最近操作耗时": [
    "Recent operation timings",
    "最近の処理時間",
    "Durée des opérations récentes"
  ],
  "阶段": [
    "Phase",
    "段階",
    "Étape"
  ],
  "耗时": [
    "Duration",
    "所要時間",
    "Durée"
  ],
  "恢复位置与数据保留": [
    "Recovery location & retention",
    "復旧先とデータ保持",
    "Emplacement et conservation"
  ],
  "最近 20 份状态备份和 20 个已结束事务保留在本机；待恢复或无法识别的事务不会自动删除。": [
    "Keeps the latest 20 state backups and 20 completed transactions locally. Pending recovery and unknown transactions are not deleted automatically.",
    "最新の状態バックアップ20件と完了した処理20件をローカルに保持します。復旧待ちや不明な処理は自動削除しません。",
    "Conserve localement 20 sauvegardes et 20 transactions terminées. Les transactions en attente ou non reconnues ne sont pas supprimées automatiquement."
  ],
  "导出脱敏诊断": [
    "Export redacted diagnostics",
    "匿名化した診断を出力",
    "Exporter un diagnostic anonymisé"
  ],
  "诊断文件已保存": [
    "Diagnostic file saved",
    "診断ファイルを保存しました",
    "Diagnostic enregistré"
  ],
  "仅包含状态、数量和阶段耗时，不包含应用名、节点名、路径、访问目标或配置。": [
    "Contains only status, counts and phase timings. Excludes app names, node names, paths, destinations and configuration.",
    "状態、件数、処理時間のみを含みます。アプリ名、ノード名、パス、アクセス先、設定は含みません。",
    "Contient uniquement les états, les nombres et les durées. Exclut les noms, chemins, destinations et configurations."
  ],
  "应用扫描": [
    "App scan",
    "アプリ検出",
    "Analyse des applications"
  ],
  "进程识别": [
    "Process discovery",
    "プロセス識別",
    "Identification des processus"
  ],
  "网络基线": [
    "Network baseline",
    "ネットワーク基準確認",
    "État réseau initial"
  ],
  "配置校验": [
    "Configuration validation",
    "設定の検証",
    "Validation de la configuration"
  ],
  "恢复工具": [
    "Recovery tools",
    "復旧ツール",
    "Outils de récupération"
  ],
  "规则写入": [
    "Writing rules",
    "ルールの書き込み",
    "Écriture des règles"
  ],
  "内核重载": [
    "Core reload",
    "コア再読み込み",
    "Rechargement du moteur"
  ],
  "网络复查": [
    "Network recheck",
    "ネットワーク再確認",
    "Nouvelle vérification réseau"
  ],
  "代理组选择或成员已变化，已停止重载。": [
    "Proxy group selection or members changed. Reload was stopped.",
    "プロキシグループの選択またはメンバーが変更されたため、再読み込みを中止しました。",
    "La sélection ou les membres du groupe proxy ont changé. Le rechargement a été arrêté."
  ],
  "代理组选择已变化，已停止重载。": [
    "Proxy group selection changed. Reload was stopped.",
    "プロキシグループの選択が変更されたため、再読み込みを中止しました。",
    "La sélection du groupe proxy a changé. Le rechargement a été arrêté."
  ],
  "本地管理记录需要核对。": [
    "Local management records need checking.",
    "ローカル管理記録の確認が必要です。",
    "Les enregistrements locaux doivent être vérifiés."
  ],
  "代理组已失效，请重新选择代理组；失效时的处理方式可在代理策略中查看。": [
    "The proxy group is unavailable. Select another group; see Proxy strategy for the failure behavior.",
    "プロキシグループが無効です。選び直してください。障害時の動作はプロキシ戦略で確認できます。",
    "Le groupe proxy est indisponible. Sélectionnez un autre groupe ; le comportement en cas de panne est indiqué dans la stratégie proxy."
  ],
  "应用分流": ["App Routing", "アプリ振分", "Routage d’apps"],
  "引擎": ["Engine", "エンジン", "Moteur"],
  "自动识别": ["Auto-detected", "自動検出", "Détecté auto"],
  "已检测到运行中": ["Running detected", "実行中を検出", "En cours d’exécution"],
  "支持单应用覆盖专属代理组": ["Per-app proxy group override supported", "アプリ別プロキシグループ上書き対応", "Groupe proxy dédié par application pris en charge"],
  "专属分流占比": ["Dedicated routing split", "専用ルーティング比率", "Répartition du routage"],
  "代理": ["Proxy", "プロキシ", "Proxy"],
  "直连": ["Direct", "直接", "Direct"],
  "独立恢复守护": ["Offline recovery guard", "独立復元ガード", "Garde de restauration"],
  "已就绪": ["Ready", "準備完了", "Prêt"],
  "待准备": ["Pending", "未準備", "En attente"],
  "离线恢复可用": ["Offline recovery ready", "オフライン復元利用可能", "Restauration hors ligne prête"],
  "首次应用时自动准备": ["Prepared automatically on first apply", "初回適用時に自動準備", "Préparé automatiquement à la première application"],
  "独立守护防断网，失败自动回退": ["Independent guardian prevents disconnects with auto-rollback", "独立ガードが切断を防ぎ失敗時は自動復元", "Garde indépendante avec retour automatique en cas d’échec"],
  "已自动识别运行中的 {0}": ["Detected running {0}", "実行中の {0} を自動検出しました", "{0} en cours d’exécution détecté"],
  "多客户端设置": ["Client settings", "クライアント設定", "Réglages clients"],
  "重新检测": ["Re-detect", "再検出", "Redétecter"],
  "自动识别 · 运行中": ["Auto-detected · Running", "自動検出・実行中", "Détecté · Actif"],
  "自动识别探测": ["Auto-detection probe", "自動検出プローブ", "Détection automatique"],
  "当前 {0} 条活跃连接 · 实际出口：{1}": ["{0} active connections · Actual exit: {1}", "現在 {0} 件の有効な接続・実際の出口：{1}", "{0} connexions actives · Sortie réelle : {1}"],
  "当前 {0} 条活跃连接": ["{0} active connections", "現在 {0} 件の有効な接続", "{0} connexions actives"],
  "为此应用指定专属代理组": ["Assign a dedicated proxy group for this app", "このアプリ専用のプロキシグループを指定", "Attribuer un groupe proxy dédié à cette application"],
  "{0} 的专属代理组": ["Dedicated proxy group for {0}", "{0} の専用プロキシグループ", "Groupe proxy dédié pour {0}"],
  "建议代理": ["Suggest proxy", "プロキシ推奨", "Proxy conseillé"],
  "建议直连": ["Suggest direct", "直接接続推奨", "Direct conseillé"],
  "常见境外协作或 AI 开发应用，通常需要走代理出口。": ["Common international collaboration or AI dev app; proxy routing is usually recommended.", "海外向け協業・AI 開発アプリのため、通常はプロキシ経由が推奨されます。", "Application internationale ou d’IA ; le routage proxy est généralement recommandé."],
  "常见国内常用软件或下载工具，通常直连更稳定且省流量。": ["Common domestic or download app; direct routing is usually faster and saves proxy traffic.", "国内向けアプリやダウンロードツールのため、直接接続が安定します。", "Application locale ou de téléchargement ; la connexion directe est recommandée."],
  "展开侧边栏": ["Expand sidebar", "サイドバーを展開", "Déplier la barre latérale"],
  "折叠侧边栏": ["Collapse sidebar", "サイドバーを折りたたむ", "Replier la barre latérale"],
  "切换浅色模式": ["Switch to light mode", "ライトモードに切替", "Passer en mode clair"],
  "切换深色模式": ["Switch to dark mode", "ダークモードに切替", "Passer en mode sombre"],
  "智能分流建议": ["Smart routing suggestions", "スマート振分提案", "Suggestions de routage"],
  "发现 {0} 个未设置应用有常见分流建议（仅提示，不自动修改网络）": ["Found routing suggestions for {0} unconfigured apps (advisory only, never auto-applied)", "未設定の {0} アプリに推奨設定があります（提案のみ・自動変更なし）", "Suggestions disponibles pour {0} applications non configurées (indicatif uniquement)"],
  "一键采纳建议": ["Apply suggestions", "提案を一括適用", "Appliquer les suggestions"],
  "忽略": ["Dismiss", "無視", "Ignorer"],
  "采纳 {0} 项智能分流建议？": ["Apply {0} routing suggestions?", "{0} 件の推奨ルーティングを適用しますか？", "Appliquer {0} suggestions de routage ?"],
  "将通过常规安全事务逐项应用，失败自动回退。不修改未在建议列表中的应用。": ["Applied via standard safe transactions with automatic rollback on failure. Other apps stay unchanged.", "通常の安全なトランザクションで適用し、失敗時は自動復元します。他のアプリは変更しません。", "Appliqué via des transactions sûres avec retour automatique en cas d’échec."],
  "确认采纳": ["Confirm & apply", "適用する", "Confirmer"],
  "批量操作": ["Bulk actions", "一括操作", "Actions groupées"],
  "集中查看生效规则、域名例外、临时分流与操作记录。": ["Review active rules, domain exceptions, temporary routes, and change history.", "有効なルール、ドメイン例外、一時ルーティング、操作履歴をまとめて確認します。", "Consultez les règles actives, exceptions de domaine, routages temporaires et l’historique."],
  "有管理记录的应用": ["Apps with records", "管理記録のあるアプリ", "Apps enregistrées"],
  "已持久化分流": ["Persisted routes", "保存済みルーティング", "Routages enregistrés"],
  "与内核一致": ["Synced with core", "コアと一致", "Synchronisé"],
  "待核对": ["Needs check", "要確認", "À vérifier"],
  "规则与记录视图": ["Rules and records view", "ルールと履歴ビュー", "Vue règles et historique"],
  "生效规则": ["Active rules", "有効なルール", "Règles actives"],
  "变更历史": ["Change history", "変更履歴", "Historique"],
  "暂无域名例外，点击已设分流应用的详情即可添加": ["No domain exceptions yet. Open any configured app’s details to add one.", "ドメイン例外はまだありません。設定済みアプリの詳細から追加できます。", "Aucune exception de domaine. Ouvrez les détails d’une application configurée pour en ajouter."],
  "管理期限": ["Manage lease", "期限を管理", "Gérer la durée"],
  "当前没有进行中的临时分流": ["No active temporary routing", "進行中の一時ルーティングはありません", "Aucun routage temporaire en cours"],
  "多客户端自动识别、外观主题与设置备份迁移。": ["Multi-client auto-detection, appearance theme, and settings backup/migration.", "複数クライアント自動検出、外観テーマ、設定のバックアップと移行。", "Détection multi-clients, thème d’apparence et sauvegarde des paramètres."],
  "外观主题": ["Appearance theme", "外観テーマ", "Thème d’apparence"],
  "切换浅色、深色或跟随系统外观，仅影响界面显示。": ["Switch between Light, Dark, or System appearance. UI display only.", "ライト・ダーク・システム連動を切り替えます。画面表示のみに影響します。", "Choisissez entre Clair, Sombre ou Système. Affichage uniquement."],
  "浅色": ["Light", "ライト", "Clair"],
  "深色": ["Dark", "ダーク", "Sombre"],
  "多代理客户端自动识别": ["Multi-client auto-detection", "複数クライアント自動検出", "Détection multi-clients"],
  "自动探测本机运行中的 Clash Party、FlClash 与 Clash Verge Rev。": ["Automatically detects running Clash Party, FlClash, and Clash Verge Rev on this device.", "この端末で実行中の Clash Party、FlClash、Clash Verge Rev を自動検出します。", "Détecte automatiquement Clash Party, FlClash et Clash Verge Rev sur cet appareil."],
  "完整分流已连接": ["Full routing ready", "フル振分接続済み", "Routage complet prêt"],
  "已识别 · 控制接口可读": ["Detected · API readable", "検出済み・API読取可", "Détecté · API lisible"],
  "已识别 · 需开启控制端口": ["Detected · Enable API port", "検出済み・制御ポート要有効化", "Détecté · Activer le port API"],
  "已安装 · 未运行": ["Installed · Not running", "導入済み・停止中", "Installé · Arrêté"],
  "未检测到": ["Not detected", "未検出", "Non détecté"],
  "点击“重新检测”扫描本机代理客户端状态。": ["Click Re-detect to scan local proxy client status.", "「再検出」をクリックしてローカルクライアントを確認してください。", "Cliquez sur Redétecter pour analyser les clients locaux."],
  "快速切换场景": ["Quick switch scenario", "シナリオを切替", "Changer de scénario"],
  "已连接本机控制通道，完整支持应用分流、覆写持久化与离线恢复。": ["Connected via local control pipe with full per-app routing, persistent override, and offline recovery.", "ローカル制御チャネルに接続済み。アプリ振分・永続化・オフライン復元に対応します。", "Connecté via le canal local avec routage par application, persistance et restauration hors ligne."],
  "已安装但未运行，启动后可自动接管完整分流。": ["Installed but not running. Launch it to automatically enable full routing.", "インストール済みですが停止中です。起動すると自動的に接続されます。", "Installé mais arrêté. Lancez-le pour activer le routage complet."],
  "未检测到 Clash Party 数据目录。": ["Clash Party data directory not found.", "Clash Party のデータフォルダが見つかりません。", "Dossier de données Clash Party introuvable."],
  "已检测到 FlClash 数据目录，当前未运行。": ["FlClash data directory detected, currently not running.", "FlClash のデータフォルダを検出しましたが停止中です。", "Dossier FlClash détecté, actuellement arrêté."],
  "未检测到 FlClash。": ["FlClash not detected.", "FlClash は検出されませんでした。", "FlClash non détecté."],
  "已自动识别运行中的 FlClash 与 Mihomo 控制接口（只读状态监测；规则写入暂由 Clash Party 适配器承接）。": ["Detected running FlClash with readable Mihomo API (read-only status; rule writing currently uses Clash Party adapter).", "実行中の FlClash と Mihomo API を検出しました（読み取り専用監視）。", "FlClash actif avec API Mihomo lisible détecté (lecture seule)."],
  "已自动识别运行中的 FlClash，但当前配置未开启外部控制端口（external-controller 为空）。": ["Detected running FlClash, but external-controller is empty in its config.yaml.", "実行中の FlClash を検出しましたが、external-controller が未設定です。", "FlClash actif détecté, mais external-controller est vide dans sa configuration."],
  "已检测到 Clash Verge Rev 数据目录，当前未运行。": ["Clash Verge Rev data directory detected, currently not running.", "Clash Verge Rev のデータフォルダを検出しましたが停止中です。", "Dossier Clash Verge Rev détecté, actuellement arrêté."],
  "未检测到 Clash Verge Rev。": ["Clash Verge Rev not detected.", "Clash Verge Rev は検出されませんでした。", "Clash Verge Rev non détecté."],
  "已自动识别运行中的 Clash Verge Rev 与 Mihomo 控制接口（只读能力探测）。": ["Detected running Clash Verge Rev with readable Mihomo API (read-only inspection).", "実行中の Clash Verge Rev と Mihomo API を検出しました（読み取り専用）。", "Clash Verge Rev actif avec API Mihomo lisible détecté (lecture seule)."],
  "已自动识别运行中的 Clash Verge Rev，未检测到开放的本地控制端口。": ["Detected running Clash Verge Rev without an open local control port.", "実行中の Clash Verge Rev を検出しましたが、ローカル制御ポートが開いていません。", "Clash Verge Rev actif détecté sans port de contrôle local ouvert."],
  "查看 {0} 连接状态": ["View {0} connection status", "{0} の接続状態を表示", "Voir l’état de connexion de {0}"],
  "需开启外部控制": ["Enable external controller", "外部制御を有効化", "Activer le contrôle externe"],
  "只读检测中": ["Read-only inspection", "読み取り専用検出", "Inspection lecture seule"],
  "已自动识别并接入 FlClash 的本地 Mihomo 控制接口，支持实时应用分流与策略切换。": ["Detected and connected to FlClash local Mihomo API with live per-app routing.", "FlClash のローカル Mihomo API に接続し、リアルタイム振分に対応しています。", "Connecté à l’API Mihomo locale de FlClash avec routage par application en direct."],
  "已自动识别运行中的 FlClash，请在 FlClash「工具 → 常规 → 入站 → 外部控制器」开启后点击“重新检测”。": ["Detected running FlClash. Enable External Controller in FlClash (Tools → General → Inbound → External Controller), then click Re-detect.", "実行中の FlClash を検出しました。FlClash の「ツール → 一般 → 外部コントローラー」を有効にして「再検出」を押してください。", "FlClash actif détecté. Activez le contrôleur externe dans FlClash puis cliquez sur Redétecter."],
  "已连接 FlClash，现有分流规则尚未加载到当前内核，切换任意应用或重新应用即可同步。": ["Connected to FlClash; saved rules are not loaded in the core yet. Toggle any app or re-apply to sync.", "FlClash に接続済みです。保存済みルールを同期するには任意のアプリを再適用してください。", "Connecté à FlClash ; basculez une application pour synchroniser les règles enregistrées."],
  "当前规则已在 FlClash 内核生效；FlClash 重启或刷新订阅后需重新同步。": ["Rules are active in FlClash core; re-sync after restarting FlClash or refreshing profiles.", "ルールは FlClash コアで有効です。再起動や購読更新後は再同期してください。", "Règles actives dans FlClash ; resynchronisez après un redémarrage ou une mise à jour de profil."],
  "待同步规则": ["Ready to sync", "同期待ち", "À synchroniser"],
  "已连接 FlClash，点击上方“立即同步规则”即可将已保存的分流规则加载到当前内核。": ["Connected to FlClash. Click Sync rules above to load saved routing rules into the active core.", "FlClash に接続済みです。上の「今すぐ同期」から保存済みルールを読み込めます。", "Connecté à FlClash. Cliquez sur Synchroniser les règles pour charger les règles enregistrées."],
  "已保存的 {0} 个应用规则尚未同步到 FlClash": ["{0} saved app rules have not been synced to FlClash yet", "保存済みの {0} アプリのルールはまだ FlClash に同期されていません", "{0} règles enregistrées ne sont pas encore synchronisées avec FlClash"],
  "立即同步规则": ["Sync rules now", "今すぐ同期", "Synchroniser"]
}
