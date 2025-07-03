#!/usr/bin/env bash
# doctor.sh - 環境診断ツール
# このスクリプトは環境設定が正しく行われているかをチェックします
# 注意: このスクリプトはmacOS専用です

# グローバル変数
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
ORIGINAL_OUTPUT="/tmp/doctor_original_output.txt"
REFACTORED_OUTPUT="/tmp/doctor_refactored_output.txt"

# 色の定義
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# メイン関数
main() {
    # グローバル変数の初期化
    OUTPUT_OK=0
    API_OK=0
    AWS_OK=0
    ACCESS_KEY_SET=0
    SECRET_KEY_SET=0
    SESSION_TOKEN_SET=0
    EXPIRATION_SET=0
    EXPIRATION_VALID=0
    
    
    # OSチェック
    check_os
    
    # ヘッダー表示
    print_header
    
    # 前提条件のチェック
    check_prerequisites
    
    # ローカル環境のチェック
    check_local_environment
    
    # デプロイ関連のチェック
    check_deployment
    
    # 完了メッセージ
    print_title "チェック完了"
    echo "詳細な情報は docs/ ディレクトリのドキュメントを参照してください。"
}

# 出力関数
print_title() {
    echo -e "\n${BLUE}==== $1 ====${NC}"
}

print_subtitle() {
    echo -e "${BLUE}[ $1 ]${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "  $1"
}

# OSチェック関数
check_os() {
    if [[ "$OSTYPE" != "darwin"* ]]; then
        echo "注意: このスクリプトはmacOS専用です。他のOSでは正常に動作しない可能性があります。"
    fi
}

# 診断開始メッセージを表示
print_header() {
    echo -e "${BLUE}==========================================${NC}"
    echo -e "${BLUE}     環境診断ツール (doctor.sh)         ${NC}"
    echo -e "${BLUE}==========================================${NC}"
    echo -e "診断日時: $(LANG=C date)"
    echo -e "プロジェクトパス: ${ROOT_DIR}"
    echo -e "MacOSバージョン: $(sw_vers -productVersion)"
}

# バージョン文字列を比較する汎用関数
version_compare() {
    local version=$1
    local required_major=$2
    local required_minor=$3
    
    # バージョン文字列から数値部分を抽出
    local major=$(echo ${version} | grep -o '[0-9]\+' | head -n 1)
    local minor=$(echo ${version} | grep -o '[0-9]\+' | head -n 2 | tail -n 1)
    
    # 比較（required_major.required_minor以上をチェック）
    if [[ ${major} -gt ${required_major} ]] || [[ ${major} -eq ${required_major} && ${minor} -ge ${required_minor} ]]; then
        return 0  # 条件を満たす
    else
        return 1  # 条件を満たさない
    fi
}

# 前提条件（必須ツール）のチェック
check_prerequisites() {
    print_title "前提条件の確認 (必須ツールの確認)"
    
    # Homebrewのインストール確認
    check_homebrew
    
    # Node.jsのバージョン確認
    check_nodejs
    
    # npmのバージョン確認
    check_npm
    
    # AWSコマンドラインの確認
    check_aws_cli
    
    # Javaランタイムの確認 (DynamoDB Localに必要)
    check_java
    
    # Terraformの確認
    check_terraform
}

# Homebrewのインストール確認
check_homebrew() {
    if command -v brew &> /dev/null; then
        BREW_VERSION=$(brew --version | head -n 1 | awk '{print $2}')
        print_success "Homebrew がインストールされています: ${BREW_VERSION}"
    else
        print_warning "Homebrewがインストールされていません"
        print_info "macOSでのパッケージ管理に推奨されるツールです"
        print_info "インストール方法: https://brew.sh/ja/ の手順に従ってください"
    fi
}

# Node.jsのバージョン確認
check_nodejs() {
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node -v)
        # バージョン文字列から数値部分を抽出
        NODE_VERSION_NUM=$(echo ${NODE_VERSION} | grep -o '[0-9]\+' | head -n 1)
        
        # バージョン比較 (20以上をチェック)
        if [[ ${NODE_VERSION_NUM} -ge 20 ]]; then
            print_success "Node.js がインストールされています: ${NODE_VERSION}"
        else
            print_warning "Node.js がインストールされていますが、v20以上が必要です: ${NODE_VERSION}"
        fi
    else
        print_error "Node.js がインストールされていません"
        print_info "以下コマンドで Node.js をインストールしてください"
        print_info "brew install node"
    fi
}

# npmのバージョン確認
check_npm() {
    if command -v npm &> /dev/null; then
        NPM_VERSION=$(npm -v)
        if [[ $(echo "${NPM_VERSION}" | cut -d. -f1) -ge 10 ]]; then
            print_success "npm がインストールされています: ${NPM_VERSION}"
        else
            print_warning "npm がインストールされていますが、推奨バージョンは v10.x 以上です: ${NPM_VERSION}"
        fi
    else
        print_error "npm がインストールされていません"
        print_info "Node.js をインストールすると npm も一緒にインストールされます"
    fi
}

# AWSコマンドラインの確認
check_aws_cli() {
    if command -v aws &> /dev/null; then
        AWS_VERSION=$(aws --version)
        print_success "AWS CLI がインストールされています: ${AWS_VERSION}"

        # AWS CLIの設定確認
        check_aws_cli_config
    else
        print_error "AWS CLI がインストールされていません"
        print_info "以下コマンドで AWS CLI をインストールしてください"
        print_info "brew install awscli"
    fi
}

# AWS CLIの設定確認
check_aws_cli_config() {
    local aws_configure_list_result=$(AWS_CREDENTIAL_EXPIRATION= aws configure list 2>/dev/null)

    local aws_access_key=$(echo "${aws_configure_list_result}" | grep "access_key" | awk '{print $2}')
    local aws_secret_key=$(echo "${aws_configure_list_result}" | grep "secret_key" | awk '{print $2}')
    local aws_region=$(echo "${aws_configure_list_result}" | grep "region" | awk '{print $2}')

    local access_key_ok=$([[ -n "${aws_access_key}" ]] && [[ "${aws_access_key}" != "<not" ]] && echo 1 || echo 0)
    local secret_key_ok=$([[ -n "${aws_secret_key}" ]] && [[ "${aws_secret_key}" != "<not" ]] && echo 1 || echo 0)
    local region_ok=$([[ -n "${aws_region}" ]] && [[ "${aws_region}" != "<not" ]] && echo 1 || echo 0)

    if [[ ${access_key_ok} -eq 1 && ${secret_key_ok} -eq 1 && ${region_ok} -eq 1 ]]; then
        print_success "AWS CLI の設定が正しく行われています"
    else
        print_warning "AWS CLI の設定に問題があります"
        print_info "以下のコマンドを実行して設定を行ってください"
        print_info "設定しない場合は、DynamoDB Local の設定時にエラーが発生する可能性があります"
        [[ ${access_key_ok} -ne 1 ]] && print_info "  aws configure set aws_access_key_id dummy"
        [[ ${secret_key_ok} -ne 1 ]] && print_info "  aws configure set aws_secret_access_key dummy"
        [[ ${region_ok} -ne 1 ]]     && print_info "  aws configure set region ap-northeast-1"
    fi
}

# Javaランタイムの確認 (DynamoDB Localに必要)
check_java() {
    # 実際にjavaコマンドを実行して、バージョン情報が取得できるか確認
    if java -version &> /dev/null; then
        JAVA_VERSION=$(java -version 2>&1 | grep -i version | awk '{print $3}' | tr -d '"')
        print_success "Java Runtime Environment がインストールされています: ${JAVA_VERSION}"
    else
        print_error "Java Runtime Environment がインストールされていません"
        print_info "以下コマンドで Java をインストールしてください (DynamoDB Local に必要です)"
        print_info "brew install openjdk"
        
        # Apple SiliconとIntel Macで適切なパスを出し分け
        if [[ $(uname -m) == "arm64" ]]; then
            # Apple Silicon Mac用
            print_info "sudo ln -sfn /opt/homebrew/opt/openjdk/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk.jdk"
        else
            # Intel Mac用
            print_info "sudo ln -sfn /usr/local/opt/openjdk/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk.jdk"
        fi
    fi
}

# Terraformの確認
check_terraform() {
    if command -v terraform &> /dev/null; then
        TERRAFORM_VERSION=$(terraform version | head -n 1 | awk '{print $2}')
        # バージョン文字列から数値部分を抽出
        VERSION_NUM=$(echo ${TERRAFORM_VERSION} | grep -o '[0-9]\+\.[0-9]\+' | head -n 1)
        MAJOR=$(echo ${VERSION_NUM} | cut -d. -f1)
        MINOR=$(echo ${VERSION_NUM} | cut -d. -f2)
        
        # バージョン比較 (1.8以上をチェック)
        if [[ ${MAJOR} -gt 1 ]] || [[ ${MAJOR} -eq 1 && ${MINOR} -ge 8 ]]; then
            print_success "Terraform がインストールされています: ${TERRAFORM_VERSION}"
        else
            print_warning "Terraform がインストールされていますが、推奨バージョンは v1.8以上です: ${TERRAFORM_VERSION}"
            print_info "以下コマンドで Terraform をインストールしてください"
            print_info "brew install hashicorp/tap/terraform"
        fi
    else
        print_warning "Terraform がインストールされていません (デプロイ時に必要)"
        print_info "以下コマンドで Terraform をインストールしてください"
        print_info "brew install hashicorp/tap/terraform"
    fi
}

# ローカル起動に関連するチェック
check_local_environment() {
    print_title "ローカル起動に関連するチェック"
    
    # フロントエンド関係のチェック
    check_frontend
    
    # バックエンド関係のチェック
    check_backend
    
    # ローカルDynamoDBテーブル状態のチェック
    check_dynamodb_local
}

# フロントエンド関係のチェック
check_frontend() {
    print_subtitle "フロントエンド"
    
    # 依存関係のチェック
    if [ -f "${ROOT_DIR}/frontend/package.json" ]; then
        if [ -d "${ROOT_DIR}/frontend/node_modules" ]; then
            print_success "フロントエンドの依存関係がインストールされています"
        else
            print_error "フロントエンドの依存関係がインストールされていません"
            print_info "cd frontend && npm install を実行してください"
        fi
    else
        print_error "frontend/package.json が見つかりません"
    fi
    
    # 環境変数のチェック
    check_frontend_env_vars
    
    # フロントエンドサーバーの起動状態確認
    check_frontend_server
}

# フロントエンドの環境変数チェック
check_frontend_env_vars() {
    if [ -f "${ROOT_DIR}/frontend/.env.development" ]; then
        print_success "フロントエンド開発用環境変数ファイル (frontend/.env.development) が存在します"
        # 環境変数の内容をチェック
        if grep -q "VITE_API_URL" "${ROOT_DIR}/frontend/.env.development"; then
            VITE_API_URL_VALUE=$(grep "^VITE_API_URL=" "${ROOT_DIR}/frontend/.env.development" | head -n 1 | cut -d= -f2-)
            if [[ "${VITE_API_URL_VALUE}" == "http://localhost:3000" ]]; then
                print_success "VITE_API_URL が正しく設定されています: ${VITE_API_URL_VALUE}"
            else
                print_warning "VITE_API_URL の値が期待と異なります: ${VITE_API_URL_VALUE}"
                print_info "フロントエンド開発用環境変数ファイル (frontend/.env.development) に VITE_API_URL=http://localhost:3000 を追加してください"
            fi
        else
            print_error "frontend/.env.development に VITE_API_URL が設定されていません"
            print_info "VITE_API_URL=http://localhost:3000 を追加してください"
        fi
    else
        print_error "フロントエンド開発用環境変数ファイル (frontend/.env.development) が見つかりません"
        print_info "frontend/.env.development を作成し、VITE_API_URL=http://localhost:3000 を追加してください"
    fi
}

# フロントエンドサーバーの状態確認
check_frontend_server() {
    if lsof -i:5173 -P -n | grep LISTEN &> /dev/null; then
        print_success "フロントエンドサーバーが起動しています (port 5173)"
        # フロントエンドの応答確認
        API_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:5173)
        if [ "${API_RESPONSE}" = "200" ]; then
            print_success "フロントエンドサーバーが正常に応答しています (ステータスコード: 200)"
        else
            print_error "フロントエンドサーバーが正常に応答していません (ステータスコード: ${API_RESPONSE})"
        fi
    else
        print_error "フロントエンドサーバーが起動していません"
        print_info "新しいターミナルウィンドウを開き、cd frontend && npm run dev を実行して起動してください"
    fi
}

# バックエンド関係のチェック
check_backend() {
    print_subtitle "バックエンド"
    
    # 依存関係のチェック
    if [ -f "${ROOT_DIR}/backend/package.json" ]; then
        if [ -d "${ROOT_DIR}/backend/node_modules" ]; then
            print_success "バックエンドの依存関係がインストールされています"
        else
            print_error "バックエンドの依存関係がインストールされていません"
            print_info "cd backend && npm install を実行してください"
        fi
    else
        print_error "backend/package.json が見つかりません"
    fi
    
    # バックエンドサーバーの起動状態確認
    check_backend_server
}

# バックエンドサーバーの状態確認
check_backend_server() {
    if lsof -i:3000 -P -n | grep LISTEN &> /dev/null; then
        print_success "バックエンドサーバーが起動しています (port 3000)"
        
        # バックエンドAPIの応答確認
        check_backend_api_response
    else
        print_error "バックエンドサーバーが起動していません"
        print_info "新しいターミナルウィンドウを開き、cd backend && npm run dev を実行して起動してください"
    fi
}

# バックエンドAPIの応答確認
check_backend_api_response() {
    if command -v curl &> /dev/null; then
        API_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)
        if [ "${API_RESPONSE}" = "200" ]; then
            print_success "バックエンドサーバーが正常に応答しています (ステータスコード: 200)"
            
            # APIのレスポンス内容を確認
            API_CONTENT=$(curl -s http://localhost:3000)
            EXPECTED_CONTENT='{"message":"Training User API is running!"}'
            if [ "${API_CONTENT}" = "${EXPECTED_CONTENT}" ]; then
                print_success "バックエンドサーバーのレスポンス内容が期待通りです: ${API_CONTENT}"
            else
                print_warning "バックエンドサーバーのレスポンス内容が期待と異なります"
                print_info "期待されるレスポンス: ${EXPECTED_CONTENT}"
                print_info "実際のレスポンス: ${API_CONTENT}"
                print_info "この警告は、バックエンドAPIの '/' エンドポイントの応答を変更した場合にも表示されます"
            fi
        else
            print_error "バックエンドサーバーが正常に応答していません (ステータスコード: ${API_RESPONSE})"
            print_info "バックエンドサーバーは起動していますが、APIが正常に動作していない可能性があります"
        fi
    else
        print_warning "curlコマンドがインストールされていないため、APIの応答確認をスキップします"
    fi
}

# ローカルDynamoDBテーブル状態のチェック
check_dynamodb_local() {
    print_subtitle "DynamoDB Local"
    
    DYNAMODB_INSTALLED=0
    DYNAMODB_RUNNING=0
    DYNAMODB_TABLE_EXISTS=0
    DYNAMODB_DATA_EXISTS=0
    
    # インストール状態確認
    check_dynamodb_installation
    
    # 起動状態確認
    check_dynamodb_running
    
    # テーブル状態確認
    if command -v aws &> /dev/null; then
        if [ ${DYNAMODB_RUNNING} -eq 1 ]; then
            check_dynamodb_table
        else
            print_warning "DynamoDB Localのデータチェックはスキップされました（DynamoDB Localが起動していないため）"
        fi
    else
        print_warning "AWS CLIがインストールされていないため、テーブル状態を確認できません"
    fi
}

# DynamoDB Localのインストール状態確認
check_dynamodb_installation() {
    if [ -f "${ROOT_DIR}/tools/dynamodb-local/DynamoDBLocal.jar" ]; then
        print_success "DynamoDB Local がインストールされています"
        DYNAMODB_INSTALLED=1
    else
        print_error "DynamoDB Local がインストールされていません"
        print_info "cd backend && npm run db:install を実行してください"
    fi
}

# DynamoDB Localの起動状態確認
check_dynamodb_running() {
    if lsof -i:8000 -P -n | grep LISTEN &> /dev/null; then
        print_success "DynamoDB Local サーバーが起動しています (port 8000)"
        DYNAMODB_RUNNING=1
    else
        print_error "DynamoDB Local サーバーが起動していません"
        print_info "新しいターミナルウィンドウを開き、cd backend && npm run db:start を実行して起動してください"
    fi
}

# DynamoDBテーブルの存在とデータの確認
check_dynamodb_table() {
    # コマンドを実行し、失敗してもエラーにならないようにする
    local DESCRIBE_OUTPUT
    DESCRIBE_OUTPUT=$(AWS_CREDENTIAL_EXPIRATION= aws dynamodb describe-table --table-name users-table --endpoint-url http://localhost:8000 2>&1)
    
    if [ $? -eq 0 ]; then
        print_success "ローカルのDynamoDBテーブル 'users-table' が存在します"
        DYNAMODB_TABLE_EXISTS=1
        
        # テーブルにデータがあるかチェック
        local SCAN_OUTPUT
        SCAN_OUTPUT=$(AWS_CREDENTIAL_EXPIRATION= aws dynamodb scan --table-name users-table --endpoint-url http://localhost:8000 --max-items 1 --query "Items" --output json 2>&1)
        
        if echo "${SCAN_OUTPUT}" | grep -q "\[\]"; then
            print_warning "DynamoDB Localのテーブル 'users-table' にデータがありません"
            print_info "新しいターミナルウィンドウを開き、cd backend && npm run db:seed を実行してテストデータを投入してください"
        else
            print_success "DynamoDB Localのテーブル 'users-table' にデータが存在します"
            DYNAMODB_DATA_EXISTS=1
        fi
    else
        print_warning "DynamoDB Localにテーブル 'users-table' が存在しません"
        print_info "cd backend && npm run db:setup を実行してテーブルを作成してください"
    fi
}

# デプロイ関連チェック部分の機能
check_deployment() {
    print_title "デプロイ関連のチェック"
    print_info "ここからのチェックは、AWSにデプロイする際に必要な情報を確認します。"
    print_info "このセクションのチェックがエラーになっていても、ローカル環境での動作には影響がありません。"
    
    # AWS認証情報のチェック
    check_aws_credentials
    
    # デプロイ状態のチェック
    check_deployment_state
}

# AWS認証情報のチェック
check_aws_credentials() {
    print_subtitle "AWS認証情報"
    
    # 認証情報の各コンポーネントをチェック
    ACCESS_KEY_SET=0
    SECRET_KEY_SET=0
    SESSION_TOKEN_SET=0
    EXPIRATION_SET=0
    EXPIRATION_VALID=0
    AWS_OK=0
    OUTPUT_OK=0
    AWS_REGION=
    
    if ! command -v aws &> /dev/null; then
        print_warning "AWS認証情報のチェックはスキップされました（AWS CLIがインストールされていないため）"
        return
    fi

    # AWS CLIが実際に動作するかテスト（最初に実行）
    AWS_S3_OUTPUT=$(aws s3 ls 2>&1)
    AWS_S3_EXIT_CODE=$?

    if [ ${AWS_S3_EXIT_CODE} -eq 0 ]; then
        AWS_OK=1
        print_success "AWS認証情報が正しく設定されています (aws s3 ls コマンドが成功しました)"
    else
        print_error "AWS認証情報が正しく設定されていません (aws s3 ls コマンドが失敗しました)"
        print_info "エラーメッセージ: ${AWS_S3_OUTPUT}"
    fi

    local aws_configure_list_result=$(AWS_CREDENTIAL_EXPIRATION= aws configure list 2>/dev/null)

    check_aws_region "${aws_configure_list_result}"
    check_aws_access_key "${aws_configure_list_result}"
    check_aws_secret_key "${aws_configure_list_result}"
    check_aws_session_token "${AWS_OK}"
    check_aws_token_expiration "${aws_configure_list_result}"

    if [ ${AWS_OK} -ne 1 ]; then
        # AWS CLIが動作しない場合、認証情報が正しく設定されていない可能性が高い
        # 状況に応じたガイダンスを提供
        print_info "------------------------------------------------"
        if [ ${ACCESS_KEY_SET} -eq 0 ] || [ ${SECRET_KEY_SET} -eq 0 ]; then
            # 基本的な認証情報が欠けている場合
            print_info "AWS認証情報を設定してください。"
            print_aws_configure_command_info
        elif [ ${SESSION_TOKEN_SET} -eq 0 ]; then
            # セッショントークンが必要な場合
            print_info "AWS認証情報は設定されていますが、セッショントークンが必要な場合があります。"
            print_aws_configure_command_info
        elif [ ${EXPIRATION_SET} -eq 1 ] && [ ${EXPIRATION_VALID} -eq 0 ]; then
            # 認証情報が期限切れの場合
            print_info "AWS認証情報が期限切れです。新しい認証情報を設定してください。"
            print_aws_configure_command_info
        else
            # 権限不足の場合
            print_info "AWS認証情報は設定されていますが、必要な権限がない可能性があります。"
        fi
    fi


}

print_aws_configure_command_info() {
    print_info "AWSマネジメントコンソールのCloudShellで以下のコマンドを実行して出力をコピーし、"
    print_info "ローカルのターミナルに貼り付けて実行してください:"
    print_info "  aws configure export-credentials --format env"
}

check_aws_region() {
    local aws_configure_list_result=$1
    local value=$(echo "${aws_configure_list_result}" | grep "region" | awk '{print $2}')
    local type=$(echo "${aws_configure_list_result}" | grep "region" | awk '{print $3}')

    if [ -n "${value}" ] && [ "${value}" != "<not" ]; then
        # リージョンの検証
        if [ "${value}" = "ap-northeast-1" ]; then
            print_success "AWSリージョンが設定されていて、値も期待通りです: ${value} (${type})"
        else
            print_error "AWSリージョンが期待と異なります: ${value} (${type})"
            print_info "aws configure set region ap-northeast-1 を実行して設定してください"
        fi
    else
        print_error "AWSリージョンが設定されていません"
        print_info "aws configure set region ap-northeast-1 を実行して設定してください"
    fi
}

check_aws_access_key() {
    local aws_configure_list_result=$1
    local force_info=$2
    local value=$(echo "${aws_configure_list_result}" | grep "access_key" | awk '{print $2}')
    local type=$(echo "${aws_configure_list_result}" | grep "access_key" | awk '{print $3}')

    if [ -n "${value}" ] && [ "${value}" != "<not" ]; then
         if [ "${value}" != "****************ummy" ]; then
            print_success "Access Keyが設定されています: ${value} (${type})"
            ACCESS_KEY_SET=1
        else
            print_warning "Access Keyがダミー値に設定されています: ${value} (${type})"
            print_info "実際のAWS認証情報を設定する必要があります"
        fi
    else
        print_error "Access Keyが設定されていません"
    fi
}

check_aws_secret_key() {
    local aws_configure_list_result=$1
    local force_info=$2
    local value=$(echo "${aws_configure_list_result}" | grep "secret_key" | awk '{print $2}')
    local type=$(echo "${aws_configure_list_result}" | grep "secret_key" | awk '{print $3}')

    if [ -n "${value}" ] && [ "${value}" != "<not" ]; then
        if [ "${value}" != "****************ummy" ]; then
            print_success "Secret Keyが設定されています: ${value} (${type})"
            SECRET_KEY_SET=1
        else
            print_warning "Secret Keyがダミー値に設定されています: ${value} (${type})"
            print_info "実際のAWS認証情報を設定する必要があります"
        fi
    else
        print_error "Secret Keyが設定されていません"
    fi
}

check_aws_session_token() {

    if [ -n "${AWS_SESSION_TOKEN}" ]; then
        print_success "Session Tokenが設定されています: ...${AWS_SESSION_TOKEN: -4} (env)"
        SESSION_TOKEN_SET=1
    else
        if [ ${AWS_OK} -eq 0 ]; then
            print_warning "Session Tokenが設定されていません。必要な場合は設定してください"
        else
            print_info "Session Tokenは設定されていませんが、AWS CLIが動作しているため設定は不要です"
        fi
    fi
}

check_aws_token_expiration() {
    local aws_configure_list_result=$1
    local expiration_time=$(get_aws_token_expiration_remain_seconds "${aws_configure_list_result}")

    if [ -n "${expiration_time}" ]; then
        EXPIRATION_SET=1
        if [ ${expiration_time} -gt 0 ]; then
            EXPIRATION_VALID=1
            print_success "AWS認証情報の有効期限が設定されています (残り時間: $((expiration_time / 60))分)"
        else
            print_error "AWS認証情報の有効期限が切れています ($((expiration_time / 60 * -1))分前に期限切れ)"
        fi
    else
        print_info "AWS認証情報の有効期限は設定されていません"
    fi
}

# AWS認証情報の有効期限を取得する関数
get_aws_token_expiration_remain_seconds() {
    if [ -z "${AWS_CREDENTIAL_EXPIRATION}" ]; then
        echo ""
        return
    fi

    local expiration_time=$(date -j -f "%Y-%m-%dT%H:%M:%S%z" "$(echo ${AWS_CREDENTIAL_EXPIRATION} | sed 's/:\([0-9][0-9]\)$/\1/')" "+%s" 2>/dev/null)
    local current_time=$(date +%s)

    echo $(( (expiration_time - current_time) ))
}

# デプロイ状態のチェック
check_deployment_state() {
    print_subtitle "デプロイ状態"

    if [ ${AWS_OK} -eq 1 ]; then
        # リモートステートバケットのチェック
        check_remote_state_buckets

        # Terraformステートのチェック
        check_terraform_state

        # デプロイされたリソースのチェック
        check_deployed_resources
    else
        print_warning "リモートステートのチェックはスキップされました（AWS認証情報が正しく設定されていないため）"
    fi
}

# リモートステートバケットのチェック
check_remote_state_buckets() {
    REMOTE_STATE_BUCKETS=$(aws s3 ls --output text 2>/dev/null | grep "training-tfstate-" | awk '{print $3}' )
    if [ -n "${REMOTE_STATE_BUCKETS}" ]; then
        print_success "リモートステートのS3バケットが見つかりました:"
        echo -e "${BLUE}バケットの一覧:${NC}"
        echo "----------------------------------------"
        echo "${REMOTE_STATE_BUCKETS}"
        echo "----------------------------------------"
        
        # 各バケットの内容を確認
        for BUCKET in ${REMOTE_STATE_BUCKETS}; do
            STATE_FILES=$(aws s3 ls "s3://${BUCKET}/" --output text 2>/dev/null | grep ".tfstate" | awk '{print $4}')
            if [ -n "${STATE_FILES}" ]; then
                print_success "バケット ${BUCKET} にリモートステートファイルが見つかりました"
                echo -e "${BLUE}リモートステートファイルの一覧:${NC}"
                echo "----------------------------------------"
                echo "${STATE_FILES}"
                echo "----------------------------------------"
            else
                print_warning "リモートステートファイルは見つかりませんでした(${BUCKET})"
            fi
        done
    else
        print_error "リモートステートのS3バケットは見つかりませんでした"
    fi
}

# Terraformステートのチェック
check_terraform_state() {
    if [ -d "${ROOT_DIR}/terraform/.terraform" ]; then
        print_success "Terraformが初期化されています"
        cd "${ROOT_DIR}/terraform" || { print_error "terraformディレクトリに移動できません"; return; }

        if [ ${AWS_OK} -eq 1 ]; then
            # terraform state listコマンドを実行して結果を変数に格納（エラー出力も含む）
            TERRAFORM_STATE_LIST=$(terraform state list 2>&1)
            TERRAFORM_STATE_EXIT_CODE=$?
            TERRAFORM_STATE_HAS_RESOURCES=0
            
            # リソースが存在するか確認
            if [ ${TERRAFORM_STATE_EXIT_CODE} -eq 0 ] && [ -n "${TERRAFORM_STATE_LIST}" ]; then
                TERRAFORM_STATE_HAS_RESOURCES=1
            fi
            
            # terraform outputコマンドの結果を変数に格納（state listが成功した場合のみ）
            TERRAFORM_OUTPUT=""
            TERRAFORM_OUTPUT_EXIT_CODE=1
            
            if [ ${TERRAFORM_STATE_EXIT_CODE} -eq 0 ] && [ ${TERRAFORM_STATE_HAS_RESOURCES} -eq 1 ]; then
                TERRAFORM_OUTPUT=$(terraform output 2>&1)
                TERRAFORM_OUTPUT_EXIT_CODE=$?
            fi
            
            # ステータスフラグを初期化
            TERRAFORM_RESOURCES_DEPLOYED=0
            
            # 結果に基づいて適切なメッセージを表示
            if [ ${TERRAFORM_STATE_EXIT_CODE} -ne 0 ]; then
                # terraform state listが失敗した場合
                print_error "Terraformでデプロイされたリソースの一覧を取得できませんでした"
                print_info "エラー内容: ${TERRAFORM_STATE_LIST}"
            elif [ ${TERRAFORM_STATE_HAS_RESOURCES} -eq 0 ]; then
                # リソースがない場合
                print_error "Terraform管理下のリソースが見つかりません（まだapplyが実行されていないようです）"
                print_info "terraform apply を実行してリソースをデプロイする必要があります"
            else
                # リソースがある場合
                TERRAFORM_RESOURCES_DEPLOYED=1
                print_success "Terraformのデプロイが完了しています（リソースが作成されています）"
                echo -e "${BLUE}デプロイされたリソースの一覧:${NC}"
                echo "----------------------------------------"
                echo "${TERRAFORM_STATE_LIST}"
                echo "----------------------------------------"
            fi
            
            # リソースがデプロイされている場合のみterraform outputの結果を表示
            if [ ${TERRAFORM_RESOURCES_DEPLOYED} -eq 1 ]; then
                if [ ${TERRAFORM_OUTPUT_EXIT_CODE} -eq 0 ]; then
                    print_success "TerraformのOutputが取得できました"
                    echo -e "${BLUE}Terraform Output 一覧:${NC}"
                    echo "----------------------------------------"
                    echo "${TERRAFORM_OUTPUT}"
                    echo "----------------------------------------"
                    OUTPUT_OK=1
                else
                    print_error "Terraform Output の取得中にエラーが発生しました"
                    print_info "エラー内容: ${TERRAFORM_OUTPUT}"
                    print_info "AWS認証情報に問題がある可能性があります"
                fi
            else
                print_warning "TerraformのOutputの取得はスキップされました（リソースがデプロイされていないため）"
            fi

        else
            print_warning "Terraformのデプロイ状態のチェックはスキップされました（AWS認証情報が正しく設定されていないため）"
        fi
        
        # 元のディレクトリに戻る
        cd "${ROOT_DIR}" || { print_error "元のディレクトリに戻れません"; return; }
    else
        print_error "Terraformが初期化されていません"
        print_info "デプロイ前に terraform init を実行する必要があります。docs/deployment.md を参照してください"
    fi
}

# デプロイされたリソースのチェック
check_deployed_resources() {    
    if [ ${OUTPUT_OK} -eq 1 ]; then
        cd "${ROOT_DIR}/terraform" || { print_error "terraformディレクトリに移動できません"; return; }

        # Amplifyのデプロイ状態をチェック
        check_amplify_deployment
        
        # APIのデプロイ状態をチェック
        check_api_deployment
        
        # APIの応答内容をチェック
        if [ ${API_OK} -eq 1 ]; then
            check_api_response
        else
            print_warning "バックエンドAPIの応答確認はスキップされました（APIがデプロイされていないため）"
        fi

        cd "${ROOT_DIR}" || { print_error "元のディレクトリに戻れません"; return; }
    else
        print_warning "AWSリソースへのアクセスチェックはスキップされました（TerraformのOutputが取得できなかったため）"
    fi
}

# Amplifyのデプロイ状態をチェック
check_amplify_deployment() {
    APP_URL=$(terraform output -raw amplify_app_url 2>/dev/null)
    if [ -z "${APP_URL}" ]; then
        print_warning "Amplify Hosting URLが取得できませんでした"
        return
    fi
    
    APP_STATUS_CODE=$(curl -s -o /dev/null -w "%{http_code}" "${APP_URL}" 2>/dev/null)
    if [ ${APP_STATUS_CODE} -eq 200 ]; then
        print_success "フロントエンド(Amplify Hosting)がデプロイされています(ステータスコード: ${APP_STATUS_CODE})"
        print_info "${APP_URL}"
    else
        print_error "フロントエンド(Amplify Hosting)がデプロイされていません(ステータスコード: ${APP_STATUS_CODE})"
        print_info "フロントエンド(Amplify Hosting)のデプロイ状況を確認するには、AWSマネジメントコンソールのAmplifyサービスを参照してください"
    fi
}

# APIのデプロイ状態をチェック
check_api_deployment() {
    API_URL=$(terraform output -raw api_gateway_endpoint 2>/dev/null)
    if [ -z "${API_URL}" ]; then
        print_warning "API Gateway URLが取得できませんでした"
        return
    fi
    
    API_STATUS_CODE=$(curl -s -o /dev/null -w "%{http_code}" "${API_URL}" 2>/dev/null)
    if [ ${API_STATUS_CODE} -eq 200 ]; then
        print_success "バックエンド(API Gateway+Lambda)が正常応答です(ステータスコード: ${API_STATUS_CODE})"
        print_info "${API_URL}"
        API_OK=1
    else
        print_error "バックエンド(API Gateway+Lambda)の応答がエラーです(ステータスコード: ${API_STATUS_CODE})"
        print_info "バックエンドの状況を確認するには、AWSマネジメントコンソールのAPI GatewayサービスやCloudWatch Logsを参照してください"
    fi
}

# APIの応答内容をチェック
check_api_response() {
    API_RESPONSE=$(curl -s "${API_URL}" 2>/dev/null)
    INITIAL_VERSION_RESPONSE='{"message":"Hello from Lambda!"}'
    EXPECTED_CONTENT='{"message":"Training User API is running!"}'

    if [ "${API_RESPONSE}" = "${INITIAL_VERSION_RESPONSE}" ]; then
        print_warning "バックエンドAPIの応答がダミー値です"
        print_info "バックエンドAPIが正常にデプロイされていないかもしれません"
        print_info "cd backend && npm run deploy を実行して、バックエンドAPIのソースコードをデプロイしてください"
    elif [ "${API_RESPONSE}" = "${EXPECTED_CONTENT}" ]; then
        print_success "バックエンドAPIの応答が期待通りです: ${API_RESPONSE}"
        print_info "バックエンドAPIのソースコードが正常にデプロイされていそうです"
    else
        print_warning "バックエンドAPIの応答が期待と異なります"
        print_info "期待されるレスポンス: ${EXPECTED_CONTENT}"
        print_info "実際のレスポンス: ${API_RESPONSE}"
        print_info "この警告は、バックエンドAPIの '/' エンドポイントの応答を変更した場合にも表示されます"
    fi
}

# コマンドライン引数の処理
parse_args() {
    for arg in "$@"; do
        case $arg in
            --help)
                echo "使用方法: ./doctor.sh [オプション]"
                echo ""
                echo "オプション:"
                echo "  --help    このヘルプメッセージを表示"
                exit 0
                ;;
        esac
    done
}

# コマンドライン引数の処理と実行
parse_args "$@"
main
