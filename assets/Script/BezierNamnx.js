cc.BezierNamnx = cc.Class({
    name: 'cc.BezierNamnx',
    extends: cc.BezierBy,

    ctor: function (t, c, isRotation, angleDistance, fn, easing) {
        this._playing = true;
        this._firstUpdate = true;
        this._preOpacity = 255;
        this._toConfig = [];
        this._angleDistance = angleDistance;
        this._isRotation = isRotation;
        this._easing = easing;
        c && this.initWithDuration(t, c, fn);
    },

    stop: function () {
        this._playing = false;
    },

    initWithDuration: function (t, c, fn) {
        this._fn = fn;
        if (cc.ActionInterval.prototype.initWithDuration.call(this, t)) {
            this._toConfig = c;
            return true;
        }
        return false;
    },

    clone: function () {
        var action = new cc.BezierNamnx();
        this._cloneDecoration(action);
        action.initWithDuration(this._duration, this._toConfig);
        return action;
    },

    startWithTarget: function (target) {
        cc.BezierBy.prototype.startWithTarget.call(this, target);
        this._preOpacity = this.target.opacity;
        this.target.opacity = 0;
        var locStartPos = this._startPosition;
        var locToConfig = this._toConfig;
        var locConfig = this._config;
        // locConfig[0] = locToConfig[0].sub(locStartPos);
        // locConfig[1] = locToConfig[1].sub(locStartPos);
        // locConfig[2] = locToConfig[2].sub(locStartPos);

        for (var i = 0; i < locToConfig.length; i++) {
            locConfig[i] = locToConfig[i].sub(locStartPos);
        }
    },

    step: function (dt) {
        if (this._playing) {
            if (this._firstTick) {
                this._firstTick = false;
                this._elapsed = 0;
            } else
                this._elapsed += dt;

            var t = this._elapsed / (this._duration > 0.0000001192092896 ? this._duration : 0.0000001192092896);
            t = (1 > t ? t : 1);
            this.update(t > 0 ? t : 0);

            if (this._repeatMethod && this._timesForRepeat > 1 && this.isDone()) {
                if (!this._repeatForever) {
                    this._timesForRepeat--;
                }
                this.startWithTarget(this.target);
                this.step(this._elapsed - this._duration);
            }
            if (this.isDone() && this._fn != null) {
                this._fn();
            }
        }
    },

    _computeEaseTime: function (dt) {
        if (this._easing == null) return dt;
        let easing = cc.easing[this._easing];
        dt = easing(dt);
        return dt;
    },

    update(dt) {
        dt = this._computeEaseTime(dt);
        if (this.target) {
            var locConfig = this._config;

            var x = bezierAt(locConfig, dt).x;
            var y = bezierAt(locConfig, dt).y;

            var locStartPosition = this._startPosition;
            if (cc.macro.ENABLE_STACKABLE_ACTIONS) {
                var targetX = this.target.x;
                var targetY = this.target.y;
                var locPreviousPosition = this._previousPosition;
                locStartPosition.x = locStartPosition.x + targetX - locPreviousPosition.x;
                locStartPosition.y = locStartPosition.y + targetY - locPreviousPosition.y;
                x = x + locStartPosition.x;
                y = y + locStartPosition.y;
                if (this._firstUpdate) {
                    this._firstUpdate = false;
                } else {
                    if (this._isRotation)
                        this.target.angle = cc.angleBetweenTwoPoint(locPreviousPosition.x, locPreviousPosition.y, x, y) - this._angleDistance;
                    if (this._preOpacity == 0) {
                        this._preOpacity = 255;
                    }
                    this.target.opacity = this._preOpacity;
                }
                locPreviousPosition.x = x;
                locPreviousPosition.y = y;
                this.target.setPosition(x, y);
            } else {
                this.target.setPosition(locStartPosition.x + x, locStartPosition.y + y);
            }
        }
    }
});

cc.bezierNamnx = function (t, c, fn, isRotation, angleDistance, easing) {
    return new cc.BezierNamnx(t, c, isRotation, angleDistance, fn, easing);
};

function giaithua(num) {
    var result = 1;
    for (var i = 1; i <= num; i++) {
        result *= i;
    }
    return result;
}

function tohop(n, k) {
    return giaithua(n) / (giaithua(k) * giaithua(n - k));
}

function bezierAt(arrayVector, t) {
    var x = 0, y = 0;
    for (var i = 0; i < arrayVector.length; i++) {
        x += tohop(arrayVector.length - 1, i) * Math.pow(1 - t, arrayVector.length - 1 - i) * Math.pow(t, i) * arrayVector[i].x;
        y += tohop(arrayVector.length - 1, i) * Math.pow(1 - t, arrayVector.length - 1 - i) * Math.pow(t, i) * arrayVector[i].y;
    }
    return cc.v2(x, y);
};

cc.angleBetweenTwoPoint = function (p1x, p1y, p2x, p2y) {
    var deltaY = (p1y - p2y);
    var deltaX = (p2x - p1x);
    var result = Math.atan2(deltaX, deltaY);
    result = result * 180 / Math.PI + 180;
    return (result < 0) ? (360 + result) : result;
}
cc.moneyFomat = function (money) {
    var str = "" + money;
    var substr = "";
    var substr1 = "";
    var s = str.length % 3;
    if (s == 0) {
        for (let i = 0; i <= str.length / 3 - 1; i++) {
            substr += str.substring(i * 3, (i + 1) * 3) + ".";
        }
    } else {
        substr = str.substring(0, s) + ".";
        substr1 = str.substring(s, str.length);
        for (let i = 0; i <= substr1.length / 3 - 1; i++) {
            substr += substr1.substring(i * 3, (i + 1) * 3) + ".";
        }
    }
    return substr.substring(0, substr.length - 1);
}
cc.randomBetween = function (min, max) {
    var rand = Math.floor(Math.random() * (max + 1 - min) + min);
    return rand;
}
cc.randomBoolean = function () {
    if (Math.random() < 0.5) return true;
    return false;
}
cc.distancePoint = function (x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
}