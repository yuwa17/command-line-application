const pre_name = process.argv[2]; // コマンドライン引数を取得し、変数pre_nameに格納　想定：--name=Taro
let name; // 代入できる変数を用意

if (pre_name.startsWith('--name=')){ // --name=から始まっているなら
    name = pre_name.split('=')[1]; // =の後の名前を変数nameに格納 
}

console.log('Hello, ' + name + '!' ); // 取得したnameを用いて"Hello, {name}!を表示