const keypair = require('keypair');
const crypto = require("crypto");
const path = require("path");
const fs = require("fs");

var encrypt = function(toEncrypt, absolutePath) {
    var publicKey = fs.readFileSync(absolutePath, "utf8");
    var buffer = Buffer.from(toEncrypt);
    var encrypted = crypto.publicEncrypt(publicKey, buffer);
    return encrypted.toString("base64");
};

var encrypt_k = function(toEncrypt, key) {
    var buffer = Buffer.from(toEncrypt);
    var encrypted = crypto.publicEncrypt(key, buffer);
    return encrypted.toString("base64");
};

var decrypt = function(toDecrypt, absolutePath) {
    var privateKey = fs.readFileSync(absolutePath, "utf8");
    var buffer = Buffer.from(toDecrypt, "base64");
    var decrypted = crypto.privateDecrypt(privateKey, buffer);
    return decrypted.toString("utf8");
};

var decrypt_k = function(toDecrypt, key) {
    var buffer = Buffer.from(toDecrypt, "base64");
    var decrypted = crypto.privateDecrypt(key, buffer);
    return decrypted.toString("utf8");
};

var generate = function(dir) {
    var pair = keypair();
    var priv = path.resolve(dir, "private.pem");
    var pub = path.resolve(dir, "public.pem");

    fs.writeFile(priv, pair["private"], function(err) {
        if(err) return console.log(err);
    });
    fs.writeFile(pub, pair["public"], function(err) {
        if(err) return console.log(err);
    });
    return true;
}

module.exports = {
    encrypt: encrypt,
    decrypt: decrypt,
    encrypt_k: encrypt_k,
    decrypt_k: decrypt_k,
    generate: generate
}